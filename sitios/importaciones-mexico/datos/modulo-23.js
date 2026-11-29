// Módulo 23. Después de importar: fiscal y contable.
C("23.1", `
@sit El contador de Ramiro le pide «el pedimento» para registrar la compra de refacciones. Ramiro le ofrece la factura del distribuidor de Texas. «Esa no basta», responde el contador.
@obj
- Explicar el valor fiscal del pedimento.
- Saber qué documentos sustentan una importación en la contabilidad.
- Relacionar el pedimento con las deducciones y el acreditamiento.
@exp
## El pedimento como comprobante
En las importaciones, el comprobante fiscal de las **contribuciones** pagadas (IGI, DTA, IVA, IEPS) es el **pedimento** con su certificación de pago. La factura del proveedor extranjero no es un CFDI mexicano: sirve para demostrar el **precio** y la operación comercial, junto con los comprobantes de pago.

## Qué sustenta la importación en la contabilidad
| Concepto | Documento |
|---|---|
| Precio de la mercancía | Factura del proveedor extranjero y comprobante de pago |
| Contribuciones de importación | Pedimento pagado |
| Honorarios y servicios del agente | CFDI del agente aduanal |
| Gastos pagados por el agente por tu cuenta | Cuenta de gastos con comprobantes de terceros |
| Fletes, seguros y maniobras en México | CFDI de cada proveedor de servicios |
| Flete internacional | Factura del agente de carga o naviera |

## Requisitos para deducir y acreditar
- Las **deducciones** (costo de lo vendido) y el **acreditamiento** del IVA requieren que la mercancía se haya **importado legalmente**, que se cuente con la documentación y que se cumplan los requisitos de las leyes del ISR y del IVA.
- La información del pedimento debe coincidir con tus registros (RFC, montos).
- Si un tercero importó por ti (por ejemplo, en un «DDP» mal hecho), **no** tendrás pedimento a tu nombre: no podrás acreditar ese IVA.
> El pedimento a tu nombre es tu comprobante fiscal de la importación; sin él, pierdes acreditamientos y la prueba de legal estancia.
@legal
Ley del IVA, arts. 5 y 28 (acreditamiento del IVA de importación). Ley del ISR (deducción del costo de lo vendido y requisitos). Código Fiscal de la Federación, arts. 28 y 29.
@verif iva
@ej
**La contabilidad de Ramiro.**
1. Registra la compra con la factura del distribuidor (8,500 USD) y la transferencia.
2. Registra el IVA de importación ($25,160) con el pedimento pagado.
3. Registra los honorarios del agente con su CFDI y los gastos de patio con la cuenta de gastos.
4. Registra el flete nacional con el CFDI del transportista (con Carta Porte).
@prac
Envía a tu contador, cada mes, una carpeta por pedimento con todos los comprobantes ya ordenados.
@err
- Pensar que la factura extranjera es el comprobante de los impuestos.
- Importar a nombre de terceros y perder el acreditamiento.
- Entregar al contador solo el estado de cuenta.
@act
Une concepto con documento: (1) IVA de importación; (2) honorarios del agente; (3) precio de la mercancía. Documentos: (a) CFDI del agente; (b) pedimento; (c) factura del proveedor y comprobante de pago.
@sol
1-b, 2-a, 3-c.
@quiz
? ¿Qué documento comprueba las contribuciones de importación?
* El pedimento con su certificación de pago
- La factura del proveedor extranjero
- La lista de empaque
> Es el comprobante fiscal de las contribuciones.
?v Si la mercancía se importó a nombre de un tercero, no podrás acreditar ese IVA.
> El pedimento debe estar a tu nombre.
? ¿Qué documento ampara los honorarios del agente aduanal?
* Su CFDI
- El BL
- La Carta Porte
> Por sus servicios.
? ¿Qué demuestra el precio de la mercancía?
* La factura del proveedor y el comprobante de pago
- El pedimento solamente
- Un correo
> Junto con la contabilidad.
?f La factura del proveedor extranjero es un CFDI mexicano.
> Es un documento extranjero.
@res
- El pedimento comprueba las contribuciones de importación.
- La factura extranjera y el pago demuestran el precio.
- Los servicios en México se amparan con CFDI.
- Deducir y acreditar requiere importación legal a tu nombre.
- Entrega a tu contador una carpeta por pedimento.
@glos pedimento; comprobante fiscal; deducción
`);

C("23.2", `
@sit Marisol pagó $138,076.67 de IVA en la aduana en septiembre. Su contador le explica cómo y cuándo recuperarlo.
@obj
- Explicar el acreditamiento del IVA de importación.
- Conocer sus requisitos y el momento en que procede.
- Entender los saldos a favor y su devolución o compensación.
@exp
## El mecanismo
El **IVA acreditable** es el IVA que pagaste (al importar o al comprar en México) y que puedes **restar** del IVA que cobras a tus clientes. Cada mes:
> IVA a pagar = IVA trasladado (cobrado en ventas) − IVA acreditable.
Si el acreditable es mayor, tienes **saldo a favor**.

## Requisitos generales
- Que la importación corresponda a bienes **estrictamente indispensables** para tus actividades gravadas.
- Que el IVA se haya **pagado efectivamente** (pedimento con certificación de pago).
- Que la importación esté a **tu nombre** y se cumplan los requisitos de deducción.
- En el caso de importaciones, el IVA se acredita en el **mes en que se pagó** en la aduana (conforme a la ley).
- Que tus actividades sean gravadas (si tienes actividades exentas, el acreditamiento se calcula en proporción).

## Saldos a favor
- Pueden **compensarse** contra otros impuestos o solicitarse en **devolución**, conforme a las reglas.
- La devolución puede implicar revisión de la autoridad: ten tu documentación en orden.

## Efecto en el flujo
El IVA se recupera **en tu declaración**, no en efectivo inmediato (salvo devolución). Si vendes poco ese mes, puedes acumular saldo a favor.
> El IVA de importación vuelve a ti por la vía del acreditamiento; asegúrate de cumplir los requisitos y registrarlo en el mes correcto.
@legal
Ley del IVA, arts. 4, 5 (requisitos del acreditamiento), 6 (saldos a favor) y 28. Código Fiscal de la Federación, arts. 22 y 23 (devolución y compensación).
@verif iva
@ej
**El IVA de Marisol (estimado).**
1. Septiembre: IVA de importación pagado $138,076.67.
2. Ventas de septiembre: IVA trasladado $40,000.
3. IVA del mes: 40,000 − 138,076.67 = −$98,076.67 → saldo a favor.
4. Octubre: IVA trasladado $70,000; aplica el saldo a favor según las reglas de compensación.
5. Noviembre: el saldo se termina de absorber.
@prac
Pide a tu contador que registre el pedimento en el mes del pago y lleve control del saldo a favor.
@err
- Acreditar el IVA en un mes equivocado.
- Acreditar IVA de importaciones a nombre de otros.
- No considerar el saldo a favor en el flujo de efectivo.
@act
IVA trasladado del mes $50,000; IVA acreditable (incluido el de importación) $80,000. ¿Qué resultado tienes?
@sol
Saldo a favor de $30,000.
@quiz
? ¿Cómo se calcula el IVA a pagar de un mes?
* IVA trasladado menos IVA acreditable
- IVA acreditable más IVA trasladado
- Solo el IVA de importación
> Si es negativo, hay saldo a favor.
?n IVA trasladado $50,000 e IVA acreditable $80,000. ¿Saldo a favor? | 30000 | 0.5 | MXN
> 80,000 − 50,000.
?v El IVA de importación debe estar efectivamente pagado para acreditarse.
> Con el pedimento pagado.
? ¿Qué se puede hacer con un saldo a favor?
* Compensarlo o solicitarlo en devolución, según las reglas
- Nada
- Regalarlo
> Con documentación en orden.
?f Puedes acreditar el IVA de una importación hecha a nombre de un tercero.
> Debe estar a tu nombre.
@res
- El IVA acreditable se resta del IVA trasladado.
- Requiere pago efectivo, importación a tu nombre y actividades gravadas.
- En importaciones se acredita en el mes del pago.
- Los saldos a favor se compensan o devuelven.
- Considera el saldo a favor en tu flujo.
@glos acreditamiento del IVA; IVA trasladado; saldo a favor; compensación
`);

C("23.3", `
@sit Sofía pregunta: «¿Puedo deducir todo lo que pagué para importar en el mes que lo pagué?». Su contador le explica que la mercancía se deduce cuando se vende.
@obj
- Explicar cómo se registra el inventario importado.
- Distinguir compra, inventario y costo de lo vendido.
- Conocer qué gastos de importación forman parte del costo.
@exp
## Inventario y costo de lo vendido
Para la mayoría de las empresas que compran para revender, la mercancía importada se registra como **inventario** y se **deduce** como **costo de lo vendido** conforme se vende, de acuerdo con la Ley del ISR.

## Qué forma parte del costo de la mercancía
En general, el costo incluye el **precio** de la mercancía y los **gastos incidentales** de su adquisición: fletes, seguros, impuestos de importación no acreditables (IGI, DTA), honorarios del agente aduanal, maniobras, entre otros, conforme a las reglas fiscales y contables. El **IVA acreditable no** forma parte del costo.

## Métodos de valuación
La ley permite métodos como el **costo promedio** o **primeras entradas, primeras salidas**, entre otros. Cada importación con distinto tipo de cambio y costos cambia el costo promedio.

## Control de inventarios
- Relaciona cada **lote** de inventario con su **pedimento**: sirve para la legal estancia y para el costo.
- Registra **mermas** y mercancía dañada conforme a las reglas (pueden requerir documentación especial para deducirse).
- Haz **conteos** periódicos.
!! Las reglas fiscales de deducción y valuación tienen detalles y excepciones. Consulta a tu contador.
> La mercancía importada se deduce al venderse, con su costo completo de adquisición; el control de inventario por pedimento lo hace posible.
@legal
Ley del ISR (costo de lo vendido, valuación de inventarios y deducciones). Normas de información financiera aplicables. Ley Aduanera, art. 146 (legal estancia).
@ej
**El inventario de Sofía (estimado).**
1. Importa 2,000 cremas con costo total (sin IVA acreditable) de $180,000 → $90 por pieza.
2. En octubre vende 800: costo de lo vendido $72,000.
3. Al cierre de octubre tiene 1,200 en inventario por $108,000.
4. Cada lote está ligado al número de pedimento.
@prac
Usa un sistema de inventario que guarde el número de pedimento por lote; te ahorrará trabajo en revisiones y en cálculos de costo.
@err
- Deducir toda la mercancía al comprarla.
- Incluir el IVA acreditable en el costo.
- No relacionar el inventario con los pedimentos.
@act
Si importaste 1,000 piezas con costo total de $50,000 y vendiste 400, ¿cuál es el costo de lo vendido y el inventario final?
@sol
Costo por pieza $50. Costo de lo vendido: $20,000. Inventario final: 600 piezas por $30,000.
@quiz
? ¿Cuándo se deduce, en general, la mercancía importada para revender?
* Cuando se vende, como costo de lo vendido
- Cuando se paga al proveedor
- Nunca
> Se registra como inventario.
?n Costo total $50,000 por 1,000 piezas; vendes 400. ¿Costo de lo vendido? | 20000 | 0.5 | MXN
> 400 × 50.
?v El IVA acreditable no forma parte del costo de la mercancía.
> Se recupera por separado.
? ¿Para qué sirve relacionar cada lote con su pedimento?
* Para demostrar la legal estancia y calcular el costo
- Para cambiar el arancel
- Para nada
> Es control de inventario.
?f El costo de la mercancía incluye solo el precio del proveedor.
> Incluye gastos incidentales de adquisición.
@res
- La mercancía importada se registra como inventario.
- Se deduce como costo de lo vendido al venderse.
- El costo incluye precio y gastos incidentales, sin IVA acreditable.
- Usa un método de valuación y controla mermas.
- Relaciona lotes con pedimentos.
@glos inventario; costo de lo vendido; costo promedio; merma
`);

C("23.4", `
@sit Ramiro vende las refacciones importadas a talleres. Un cliente le pide factura. ¿Hay algo especial al facturar mercancía importada?
@obj
- Emitir CFDI por la venta de mercancía importada.
- Saber cuándo incluir información aduanera en el CFDI.
- Cumplir con las obligaciones de información al vender.
@exp
## El CFDI de venta
Vendes la mercancía importada como cualquier otra: emites un **CFDI de ingreso** con el IVA trasladado (16 %, o la tasa que corresponda). La mercancía ya es nacional (si se importó en definitiva).

## Información aduanera en el CFDI
En ciertos casos, las reglas del CFDI prevén incluir el **número de pedimento** en el concepto, por ejemplo en **ventas de primera mano** de mercancías importadas (cuando el importador vende directamente la mercancía que importó). Revisa con tu contador si tu caso lo requiere y cómo llenarlo conforme a la guía vigente.

## Otras obligaciones al vender
- **Etiquetado** conforme a las NOM en el producto que entregas.
- **Precio con impuestos incluidos** al consumidor final (Ley Federal de Protección al Consumidor).
- **Garantías** e información conforme a las NOM y a Profeco.
- **Carta Porte** si trasladas la mercancía.

## Exportación o reexportación
Si en lugar de vender en México reexportas mercancía, aplican reglas distintas (pedimento de exportación, tasa 0 % de IVA en exportaciones, requisitos del CFDI con complemento de comercio exterior en ciertos casos).
> Factura la venta como cualquier mercancía nacional y, cuando corresponda, incluye el número de pedimento en el CFDI.
@legal
Código Fiscal de la Federación, arts. 29 y 29-A (requisitos del CFDI, incluida la información aduanera en ventas de primera mano). Ley del IVA. Ley Federal de Protección al Consumidor.
@verif iva
@ej
**La factura de Ramiro.**
1. Vende 50 juegos de balatas a un taller.
2. Emite su CFDI con IVA de 16 %.
3. Como es venta de primera mano de mercancía que él importó, su contador revisa si debe incluir el número de pedimento en el concepto conforme a la guía vigente.
4. Entrega las balatas con etiqueta conforme.
@prac
Configura tu sistema de facturación para capturar el número de pedimento por producto cuando sea necesario.
@err
- Olvidar el IVA en la factura.
- No incluir el pedimento cuando la regla lo exige.
- Vender sin etiqueta conforme.
@act
¿Qué tasa de IVA aplica normalmente a la venta en México de licuadoras importadas? ¿Y a su exportación?
@sol
Venta en México: tasa general de 16 % (salvo regímenes especiales, como el estímulo fronterizo en ciertas ventas). Exportación: tasa 0 %, cumpliendo requisitos.
@quiz
? ¿Qué CFDI emites al vender mercancía importada?
* Un CFDI de ingreso con el IVA trasladado
- Un pedimento
- Un BL
> Como cualquier venta.
?v En ciertos casos, como ventas de primera mano, el CFDI debe incluir el número de pedimento.
> Verifica la regla vigente.
? ¿Qué obligación tienes al vender al consumidor final?
* Mostrar precios con impuestos incluidos y cumplir el etiquetado
- Ocultar el origen
- No dar garantía
> Ley Federal de Protección al Consumidor.
? ¿Qué tasa de IVA aplica normalmente a la exportación de bienes?
* 0 %
- 16 %
- 33.5 %
> Cumpliendo requisitos.
?f La mercancía importada en definitiva no puede venderse con CFDI normal.
> Se vende como mercancía nacional.
@res
- La venta se factura con CFDI de ingreso y su IVA.
- En ventas de primera mano puede requerirse el número de pedimento.
- Cumple etiquetado, precios con impuestos y garantías.
- La exportación tiene IVA a tasa 0 % con requisitos.
- Configura tu facturación para capturar el pedimento.
@glos CFDI de ingreso; venta de primera mano; complemento de comercio exterior
`);

C("23.5", `
@sit En una visita de la autoridad, a Marisol le piden la contabilidad electrónica y los pedimentos de los últimos tres años. Por suerte tiene todo ordenado.
@obj
- Cumplir con la contabilidad electrónica relacionada con importaciones.
- Conocer los plazos de conservación.
- Preparar respuestas rápidas a requerimientos.
@exp
## Contabilidad electrónica
Los contribuyentes obligados deben llevar su contabilidad en sistemas electrónicos y, en ciertos casos, enviar información al SAT (catálogo de cuentas, balanza de comprobación y, a solicitud, pólizas). Las importaciones se registran en **pólizas** que deben relacionarse con sus **comprobantes**: pedimentos, CFDI, facturas extranjeras y pagos.

## Conservación
- Plazo general: **{{tasa:conservacion}}** desde la presentación de la declaración del ejercicio, con supuestos de plazos mayores.
- Incluye: pedimentos, facturas, documentos de transporte, pruebas de origen, certificados, manifestaciones de valor, contratos, comprobantes de pago y registros contables.
- Para el origen en el T-MEC, también conserva la documentación por el plazo que exige el tratado.

## Requerimientos
La autoridad puede pedir información por revisión de gabinete, visita domiciliaria o requerimientos específicos (por ejemplo, de comercio exterior o de origen). Tener un **expediente por pedimento** permite responder en días, no en semanas.

## Digital y respaldado
- Archivos en PDF y XML (los CFDI se conservan en XML).
- Respaldo en dos lugares distintos.
- Nombres de archivo uniformes.
> Una contabilidad ordenada por pedimento te permite responder cualquier revisión con rapidez y sin estrés.
@legal
Código Fiscal de la Federación, arts. 28 (contabilidad y contabilidad electrónica) y 30 (conservación). Ley Aduanera, art. 59. T-MEC, capítulo 5 (registros).
@verif conservacion
@ej
**La respuesta de Marisol.**
1. La autoridad pide pedimentos y comprobantes de 2024 a 2026.
2. Marisol entrega en dos días una carpeta digital por pedimento con pólizas, CFDI y pagos.
3. La revisión concluye sin observaciones.
@prac
Haz un simulacro anual: elige tres pedimentos al azar y reúne su expediente completo en menos de una hora.
@err
- Guardar solo PDF de los CFDI (también se conservan los XML).
- No respaldar.
- Desechar documentos antes de tiempo.
@act
Escribe la estructura de carpetas que usarías para conservar tu contabilidad de importaciones.
@sol
Por ejemplo: «Año > Mes > Pedimento > (pedimento, factura, transporte, origen, NOM, pagos, CFDI XML y PDF, póliza contable)».
@quiz
? ¿Cuál es el plazo general de conservación de la contabilidad?
* 5 años
- 1 año
- 6 meses
> Con supuestos de plazos mayores.
?v Los CFDI deben conservarse en XML.
> No solo en PDF.
? ¿Qué facilita responder rápido a un requerimiento?
* Un expediente ordenado por pedimento
- Tener todo en el correo
- Guardar solo estados de cuenta
> Una carpeta por operación.
? ¿Cuántos respaldos conviene tener?
* Al menos dos, en lugares distintos
- Ninguno
- Uno en un cuaderno
> Protege tu información.
?f La documentación de origen puede desecharse al importar.
> Debe conservarse por el plazo aplicable.
@res
- La contabilidad electrónica relaciona pólizas y comprobantes.
- Se conserva por 5 años en general, a veces más.
- Incluye pedimentos, facturas, transporte, origen, certificados y pagos.
- Guarda XML y PDF con respaldo.
- Haz simulacros de respuesta.
@glos contabilidad electrónica; póliza contable; conservación de la contabilidad
`);

C("23.6", `
@sit Ramiro crece y un asesor le habla de la «certificación de IVA e IEPS» y del «Operador Económico Autorizado». ¿Le convienen?
@obj
- Conocer la certificación en materia de IVA e IEPS.
- Conocer el esquema de Operador Económico Autorizado (OEA).
- Evaluar si convienen a una empresa importadora.
@exp
## Certificación en materia de IVA e IEPS
Es un esquema del SAT para empresas que operan **regímenes temporales** (IMMEX, depósito fiscal, recinto fiscalizado estratégico, entre otros). Otorga un **crédito fiscal** contra el IVA e IEPS de las importaciones temporales, en lugar de pagarlos o garantizarlos. Tiene modalidades (por ejemplo, A, AA y AAA) con requisitos y beneficios crecientes.
- **Para quién:** empresas manufactureras y logísticas con regímenes temporales.
- **No aplica** a la importación definitiva típica de un comercializador.

## Operador Económico Autorizado (OEA)
Es un programa de **seguridad de la cadena de suministro** que reconoce a empresas que cumplen estándares de seguridad, control y cumplimiento. Beneficios típicos:
- Menos revisiones y prioridad en el despacho.
- Carriles exclusivos en ciertas aduanas.
- Reconocimiento mutuo con programas de otros países (según acuerdos).
Requisitos: historial de cumplimiento, controles de seguridad física, de personal, de socios comerciales y de información, auditorías.

## ¿Conviene?
| Empresa | Recomendación |
|---|---|
| Comercializadora pequeña | Probablemente no al inicio; enfócate en cumplimiento básico |
| Importador frecuente con volumen | El OEA puede dar ventajas en el despacho |
| Manufactura con IMMEX | La certificación IVA/IEPS es casi indispensable |
> La certificación IVA/IEPS es para regímenes temporales; el OEA, para empresas con volumen que quieren un despacho más ágil y seguro.
@legal
Ley del IVA, art. 28-A (crédito fiscal en importaciones temporales). Ley Aduanera, arts. 100-A a 100-C (esquemas de certificación). RGCE 2026, reglas del capítulo 7 (certificación de empresas y OEA).
@ej
**La evaluación de Ramiro.**
1. No opera regímenes temporales: la certificación IVA/IEPS no le aplica.
2. Importa 3 camiones por semana: el OEA podría reducir tiempos en el cruce.
3. Decide primero ordenar sus controles internos durante un año y después evaluar el OEA.
@prac
Si planeas crecer en comercio exterior, empieza a documentar tus controles (proveedores, personal, seguridad) aunque aún no pidas una certificación.
@err
- Pedir la certificación IVA/IEPS sin operar regímenes temporales.
- Solicitar el OEA sin controles internos reales.
- Pensar que las certificaciones sustituyen el cumplimiento diario.
@act
¿Qué esquema le conviene a cada empresa? (a) Maquiladora con IMMEX; (b) importador con 15 cruces semanales; (c) tienda con 2 importaciones al año.
@sol
(a) Certificación IVA/IEPS (y quizás OEA). (b) OEA. (c) Ninguno por ahora; cumplimiento básico.
@quiz
? ¿Para quién es principalmente la certificación de IVA e IEPS?
* Empresas con regímenes temporales como IMMEX
- Pasajeros
- Compradores por paquetería
> Otorga crédito fiscal.
?v El OEA es un programa de seguridad de la cadena de suministro.
> Con beneficios en el despacho.
? ¿Qué beneficio típico da el OEA?
* Menos revisiones y prioridad en el despacho
- Exención del IVA
- Exención de NOM
> Además de reconocimientos mutuos.
? ¿Qué requiere el OEA?
* Historial de cumplimiento y controles de seguridad
- Solo pagar una cuota
- Ser una empresa nueva
> Con auditorías.
?f Una certificación sustituye el cumplimiento diario.
> Exige cumplir siempre.
@res
- La certificación IVA/IEPS da crédito fiscal en regímenes temporales.
- El OEA reconoce estándares de seguridad y cumplimiento.
- El OEA agiliza el despacho para empresas con volumen.
- Las comercializadoras pequeñas suelen empezar con cumplimiento básico.
- Documenta tus controles desde ahora.
@glos certificación IVA e IEPS; Operador Económico Autorizado; crédito fiscal
`);

C("23.7", `
@sit Sofía quiere un calendario para no olvidar ninguna obligación de su empresa importadora: mensuales, anuales y por operación.
@obj
- Armar el calendario de obligaciones de un importador.
- Distinguir obligaciones por operación, mensuales y anuales.
- Asignar responsables.
@exp
## Por operación
| Obligación | Cuándo |
|---|---|
| Verificar padrón, encargo, opinión de cumplimiento | Antes de embarcar |
| Clasificación, regulaciones y NOM | Antes de comprar |
| Manifestación de valor | En el despacho, conforme al calendario vigente |
| Revisar el borrador del pedimento | Antes de pagar |
| Expediente completo | Al cerrar la operación |

## Mensuales
- Declaraciones de impuestos (IVA, ISR y retenciones, según tu régimen) con el acreditamiento del IVA de importación.
- Contabilidad electrónica (cuando aplique).
- Revisión del **buzón tributario** y de la **opinión de cumplimiento**.
- Conciliación de **cuentas de gastos** del agente aduanal.
- Revisión de los **pedimentos** del mes anterior con el agente.

## Anuales
- Declaración anual.
- Renovación de **encargos conferidos** (según su vigencia) y revisión de la **e.firma** (vigencia).
- Revisión de **certificados NOM**, permisos y avisos (vigencias y saldos).
- Revisión de **fracciones** con la tarifa y las RGCE del nuevo año (publicadas a fines de diciembre).
- Revisión anual de **proveedores**.
- Reporte anual de programas (IMMEX, PROSEC) si aplica.

## Eventuales
- Avisos al RFC (domicilio, socios, actividades).
- Atención a requerimientos.
- Cambios por decretos (aranceles, NOM, prohibiciones).
> Un calendario con responsables convierte las obligaciones en rutina y evita suspensiones y multas.
@legal
Código Fiscal de la Federación (declaraciones, contabilidad, avisos, buzón). Ley Aduanera, art. 59. RGCE 2026 (padrón y encargo). Decretos de programas de fomento (reportes anuales).
@verif mve sectores
@ej
**El calendario de Sofía.**
1. Día 5 de cada mes: revisa buzón y opinión de cumplimiento (Sofía).
2. Día 10: concilia cuentas de gastos con el agente (asistente).
3. Día 17: declaraciones mensuales (contador).
4. Enero: revisa RGCE, tarifa y vigencias de certificados (Sofía y agente).
5. Cada pedido: lista de 25 puntos de la lección 4.9.
@prac
Pon el calendario en una herramienta compartida con alertas y responsables; revísalo cada mes con tu contador.
@err
- Dejar vencer la e.firma o el encargo.
- No revisar los cambios de las RGCE y la tarifa al inicio del año.
- No asignar responsables.
@act
Escribe tres obligaciones mensuales y tres anuales de un importador.
@sol
Mensuales: declaraciones, revisión de buzón y opinión, conciliación de cuentas de gastos. Anuales: declaración anual, renovación de encargos y e.firma, revisión de certificados y fracciones con las reglas del nuevo año.
@quiz
? ¿Qué conviene revisar cada mes?
* Buzón tributario y opinión de cumplimiento
- El color del logotipo
- La placa del buque
> Para evitar suspensiones.
?v Al inicio de cada año conviene revisar la tarifa y las RGCE nuevas.
> Se publican a fines de diciembre.
? ¿Qué se revisa antes de pagar cada pedimento?
* Su borrador
- La declaración anual
- El IMPI
> Para evitar rectificaciones.
? ¿Qué obligación es anual para programas de fomento?
* El reporte anual (por ejemplo, IMMEX o PROSEC)
- La Carta Porte
- La lista de empaque
> Si aplica.
?f Las obligaciones fiscales del importador terminan al liberar la mercancía.
> Continúan cada mes y cada año.
@res
- Hay obligaciones por operación, mensuales, anuales y eventuales.
- Revisa buzón, opinión, declaraciones y cuentas de gastos cada mes.
- Revisa vigencias, reglas y tarifa cada año.
- Asigna responsables y alertas.
- Atiende cambios por decretos.
@glos calendario de obligaciones; vigencia; declaración mensual
`);

Q("M23", `
? ¿Qué documento comprueba el IVA pagado al importar?
* El pedimento
- La factura del proveedor
- La lista de empaque
> Con su certificación de pago.
?v El IVA de importación acreditable no forma parte del costo de la mercancía.
> Se recupera.
? ¿Cuándo se deduce la mercancía importada para revender?
* Al venderse, como costo de lo vendido
- Al pagar el anticipo
- Al llegar al puerto
> Se registra como inventario.
? ¿Para quién es la certificación de IVA e IEPS?
* Empresas con regímenes temporales
- Todos los importadores definitivos
- Pasajeros
> Da crédito fiscal.
?f Los CFDI pueden conservarse solo en PDF.
> Se conservan en XML.
`);
