// Módulo 6. Documentos de la importación.
C("6.1", `
@sit Marisol recibe de su proveedor un correo con seis archivos adjuntos, con nombres en inglés: la factura, la lista de empaque, el borrador del conocimiento de embarque, un certificado, fotos y el contrato. Su agente le pide además «el COVE y la manifestación de valor». ¿Qué es cada cosa y cuándo se usa?
@obj
- Identificar los documentos de una importación y quién emite cada uno.
- Relacionar cada documento con la etapa en que se necesita.
- Detectar los documentos críticos para el despacho.
@exp
## El mapa de documentos
| Etapa | Documento | Quién lo emite | Para qué |
|---|---|---|---|
| Compra | Cotización y factura proforma | Proveedor | Acordar precio y condiciones |
| Compra | Orden de compra o contrato | Importador y proveedor | Formalizar el pedido |
| Producción | Reporte de inspección | Empresa de inspección | Verificar calidad antes de pagar |
| Embarque | **Factura comercial** | Proveedor | Valor, descripción, condiciones |
| Embarque | **Lista de empaque** | Proveedor | Contenido de cada bulto |
| Embarque | **Conocimiento de embarque o guía aérea** | Naviera, aerolínea o agente de carga | Prueba del contrato de transporte |
| Embarque | **Prueba de origen** | Exportador, productor o importador (según el tratado) | Pedir preferencia arancelaria |
| Embarque | Certificados sanitarios, fitosanitarios, de análisis | Autoridad o laboratorio del país de origen | Requisitos de algunas mercancías |
| Despacho | **Acuse de valor (COVE)** y **manifestación de valor** | Agente aduanal e importador por la ventanilla única | Declarar el valor y sus elementos |
| Despacho | **Documentos de regulaciones** | Dependencias y organismos | Permisos, certificados NOM, constancias |
| Despacho | **Pedimento** | Agente aduanal | Declaración aduanera |
| Después | **Carta Porte** | Transportista | Traslado en México |
| Siempre | Comprobantes de pago | Bancos | Prueban el precio y los gastos |

## Los documentos críticos
Sin **factura**, **documento de transporte**, **valor declarado** y **cumplimiento de regulaciones**, no hay despacho. Una diferencia entre ellos (por ejemplo, cantidades distintas entre factura y lista de empaque) es de las causas más comunes de problemas en el reconocimiento.

## Coherencia
Todos los documentos deben contar la **misma historia**: mismo vendedor y comprador, mismas cantidades, pesos, descripciones, valores e Incoterm. Revisa los borradores **antes** del embarque: es fácil corregir un borrador y caro corregir un documento cuando la mercancía ya llegó.
> Pide a tu proveedor los borradores de factura, lista de empaque y conocimiento de embarque antes de embarcar, y revísalos con tu agente aduanal.
@legal
Ley Aduanera, art. 36-A (documentos que acompañan al pedimento). RGCE 2026 (requisitos de la factura, valor y documentos electrónicos).
@verif mve vutce
@ej
**Marisol ordena sus archivos.**
1. Identifica cada archivo: factura comercial, lista de empaque y borrador del conocimiento de embarque.
2. El certificado resulta ser un certificado de pruebas del país de origen: útil, pero no sustituye el certificado NOM.
3. Revisa los borradores: la lista de empaque dice 495 cajas y la factura, 500. Pide la corrección antes del embarque.
4. Envía todo a su agente aduanal para que prepare el acuse de valor y la manifestación de valor.
@prac
Crea una tabla de control por embarque con cada documento, quién lo envía, fecha de borrador, fecha de versión final y estatus de revisión.
@err
- Revisar los documentos cuando la mercancía ya llegó.
- Aceptar diferencias «pequeñas» entre factura, lista de empaque y BL.
- Pensar que un certificado del país de origen sustituye a uno mexicano.
@act
Une cada documento con quien lo emite: (1) factura comercial, (2) conocimiento de embarque, (3) pedimento, (4) Carta Porte. Emisores: (a) agente aduanal, (b) proveedor, (c) naviera o agente de carga, (d) transportista en México.
@sol
1-b, 2-c, 3-a, 4-d.
@quiz
? ¿Quién emite la factura comercial?
* El proveedor
- La aduana
- El agente aduanal
> El vendedor emite la factura.
?v Todos los documentos deben coincidir en cantidades, descripciones y valores.
> Las diferencias generan problemas en el reconocimiento.
? ¿Qué documento prueba el contrato de transporte marítimo?
- La factura proforma
* El conocimiento de embarque (BL)
- La Carta Porte
> El BL lo emite la naviera o el agente de carga.
? ¿Cuándo conviene revisar los borradores de los documentos?
* Antes del embarque
- Cuando la mercancía ya llegó
- Después de venderla
> Corregir un borrador es mucho más fácil.
?f La Carta Porte se usa para el transporte internacional marítimo.
> Ampara el traslado de mercancías en territorio nacional.
@res
- Cada etapa genera documentos: compra, embarque, despacho y transporte nacional.
- Factura, transporte, valor y regulaciones son críticos.
- Todos deben contar la misma historia.
- Revisa los borradores antes del embarque.
- Lleva una tabla de control por embarque.
@glos factura comercial; lista de empaque; conocimiento de embarque; COVE; factura proforma
`);

C("6.2", `
@sit La primera factura del proveedor de Marisol dice, traducida: «Aparatos de cocina, 2,000 piezas, 36,000 USD». Su agente la rechaza: «Así no puedo clasificar ni demostrar el valor».
@obj
- Enumerar los datos que debe contener la factura comercial para importar.
- Reconocer los errores más frecuentes en facturas.
- Solicitar al proveedor una factura correcta.
@exp
## Para qué sirve
La **factura comercial** (o documento equivalente) es el documento principal del **valor** y de la **descripción** de la mercancía. Acompaña al pedimento y la autoridad la revisa en el despacho y en revisiones posteriores.

## Datos que debe contener
Las RGCE establecen los datos de la factura o documento equivalente. En la práctica, revisa que tenga:
| Dato | Comentario |
|---|---|
| **Lugar y fecha** de expedición | Congruente con el embarque |
| **Número** de factura | Se declara en el pedimento |
| **Vendedor**: nombre y domicilio | El proveedor real |
| **Comprador o destinatario**: nombre, domicilio y RFC | Igual que en el padrón |
| **Descripción comercial detallada** | Suficiente para clasificar: material, uso, modelo, marca, especificaciones |
| **Cantidad** y **unidad de medida** | Coincide con la lista de empaque |
| **Valor unitario** y **valor total** | Con la **moneda** |
| **Incoterm 2020** y lugar | Define qué incluye el precio |
| **País de origen** | Base para aranceles y preferencias |
| Condiciones de **pago** | Ayuda a demostrar el valor |
| Descuentos, fletes o seguros **desglosados** | Si los hay |
Las facturas en otro idioma pueden requerir **traducción** al español en los términos que señalen las reglas, en particular la descripción.

## Errores frecuentes
- Descripciones genéricas: «refacciones», «accesorios», «muestras».
- Valores redondos que no coinciden con el pago real.
- Comprador distinto al importador del pedimento.
- Falta el Incoterm o no coincide con el contrato.
- Dos facturas para la misma mercancía con precios distintos: una «para la aduana» y otra real. Esto es **subvaluación** y es ilegal.

## La factura y el valor real
El valor declarado debe ser el **precio realmente pagado o por pagar**. La autoridad puede cruzar la factura con tus **transferencias** bancarias, tu contabilidad y la información del proveedor. Con la manifestación de valor electrónica y la reforma de 2026, estas verificaciones son más frecuentes.
> Una buena factura describe lo que viene, cuánto cuesta y en qué condiciones. Si no te sirve para clasificar, no le sirve a la aduana.
@legal
Ley Aduanera, arts. 36-A y 59, fracción III. RGCE 2026 (datos de la factura o documento equivalente y su traducción).
@diag D8
@ej
**La factura corregida de Marisol.**
| Antes | Después |
|---|---|
| Aparatos de cocina (en inglés) | Licuadora eléctrica de uso doméstico, 600 W, 127 V, vaso de vidrio de 1.5 L, modelo LX-600, marca Ejemplo |
| 2,000 piezas, 36,000 USD (sin detalle) | 2,000 piezas × 18.00 USD = 36,000.00 USD |
| (sin Incoterm) | FOB Shenzhen, Incoterms 2020 |
| (sin origen) | País de origen: China |
| Comprador: nombre comercial | Casa Marisol, S.A. de C.V., RFC y domicilio fiscal |
@prac
Envía a tu proveedor una **plantilla** de factura con los datos que necesitas y pídele el borrador antes de embarcar. Revisa que el total coincida con lo que realmente pagarás.
@err
- Aceptar descripciones genéricas.
- Pedir o aceptar «dos facturas».
- No incluir el Incoterm.
- Facturar a nombre de una persona distinta del importador.
@act
Encuentra los errores en esta factura: «Vendedor: Global Trading; Comprador: Juan (sin RFC); Descripción: varios artículos; Cantidad: 1 lote; Total: 5,000».
@sol
Falta domicilio del vendedor; el comprador no coincide con un importador con RFC; descripción genérica; cantidad sin unidad ni detalle; total sin moneda ni valor unitario; falta Incoterm, país de origen, fecha y número.
@quiz
? ¿Cuál es una descripción adecuada para la factura?
* Licuadora eléctrica de uso doméstico, 600 W, vaso de vidrio de 1.5 L, modelo LX-600
- Aparatos de cocina
- Varios artículos
> La descripción debe permitir clasificar.
?v El valor declarado debe ser el precio realmente pagado o por pagar.
> La autoridad puede cruzarlo con tus pagos.
? ¿Qué dato de la factura define qué incluye el precio?
- El color de la tinta
* El Incoterm 2020 y su lugar
- El número de cajas
> El Incoterm indica si incluye flete, seguro, etc.
?f Tener una factura para la aduana con un precio menor y otra real es una práctica aceptable.
> Es subvaluación, una infracción grave que puede ser delito.
? ¿A nombre de quién debe estar el comprador en la factura?
- De cualquier persona
* Del importador que aparece en el pedimento
- Del agente aduanal
> Comprador e importador deben ser congruentes.
@res
- La factura comercial prueba el valor y describe la mercancía.
- Debe tener vendedor, comprador con RFC, descripción detallada, cantidades, valores, moneda, Incoterm y origen.
- Las descripciones genéricas impiden clasificar.
- Dos facturas con precios distintos es subvaluación.
- Pide el borrador y revísalo antes del embarque.
@glos factura comercial; subvaluación; Incoterm
`);

C("6.3", `
@sit En el reconocimiento de su contenedor, el personal de la aduana le pide al representante del agente de Marisol: «¿En qué cajas vienen las licuadoras rojas?». Sin una buena lista de empaque, revisar 500 cajas tomaría horas.
@obj
- Explicar para qué sirve la lista de empaque.
- Identificar los datos que debe contener.
- Usarla para facilitar el reconocimiento y la recepción en bodega.
@exp
## Qué es
La **lista de empaque** detalla **qué hay en cada bulto**: cajas, tarimas o paquetes, con cantidades, pesos y medidas. No es un documento de valor, sino de **contenido y logística**.

## Datos útiles
| Dato | Para qué |
|---|---|
| Número de factura relacionada | Vincularla |
| Número total de bultos y tipo (cajas, tarimas) | Coincide con BL y pedimento |
| Marcas y números de cada bulto | Ubicar mercancía en el reconocimiento |
| Contenido de cada bulto (modelo, cantidad) | Saber qué hay en cada caja |
| Peso neto y bruto por bulto y total | Coincide con BL y pedimento |
| Medidas de cada bulto y volumen total | Logística y flete |

## Por qué es importante
- **Reconocimiento aduanero:** permite revisar rápido y seleccionar bultos.
- **Coherencia:** la cantidad y el peso deben coincidir con la factura, el BL y el pedimento.
- **Recepción en bodega:** permite verificar faltantes o daños.
- **Seguro:** ayuda a documentar una reclamación por pérdida o daño.

## Marcas en las cajas
Pide al proveedor que marque cada caja con un número consecutivo, el modelo, la cantidad y, si aplica, «Hecho en…» (país de origen). Las marcas deben coincidir con la lista.
> Factura = cuánto vale. Lista de empaque = dónde está cada cosa.
@legal
La lista de empaque es un documento comercial y logístico; la Ley Aduanera exige que la información del pedimento (bultos, pesos, cantidades) sea veraz (arts. 36-A, 184 y 185).
@ej
**Extracto de la lista de Marisol (ficticia).**
| Cajas | Modelo | Piezas por caja | Peso bruto por caja | Medidas |
|---|---|---|---|---|
| 1 a 300 | LX-600 blanca | 4 | 4.5 kg | 60 × 40 × 45 cm |
| 301 a 500 | LX-600 roja | 4 | 4.8 kg | 60 × 40 × 45 cm |
| **Total** | | **2,000** | **2,310 kg** | **54 m³** |
Con esta lista, en el reconocimiento se puede abrir directamente la caja 350 para ver una licuadora roja.
@prac
Pide la lista de empaque en una hoja de cálculo además del PDF: te sirve para cargarla a tu inventario y para revisar totales automáticamente.
@err
- Pesos o bultos distintos a los del BL.
- Listas sin número de caja.
- No revisar si suma lo mismo que la factura.
@act
Una factura dice 2,000 piezas y la lista de empaque, 495 cajas de 4 piezas. ¿Hay problema?
@sol
Sí: 495 × 4 = 1,980 piezas. Falta explicar 20 piezas (¿una caja adicional?, ¿cajas con distinta cantidad?). Hay que corregir antes del embarque.
@quiz
? ¿Qué describe la lista de empaque?
* El contenido, peso y medidas de cada bulto
- El precio de cada pieza
- Las contribuciones a pagar
> Es un documento de contenido y logística.
?n Una lista indica 495 cajas con 4 piezas cada una. ¿Cuántas piezas son? | 1980 | 0 | piezas
> 495 × 4 = 1,980.
?v La lista de empaque facilita el reconocimiento aduanero.
> Permite ubicar la mercancía rápidamente.
? ¿Con qué documentos deben coincidir los pesos de la lista de empaque?
- Con la Carta Porte del año pasado
* Con el BL y el pedimento
- Con la constancia de situación fiscal
> Pesos y bultos deben ser congruentes.
?f La lista de empaque sustituye a la factura comercial.
> Son documentos distintos con funciones distintas.
@res
- La lista de empaque detalla el contenido de cada bulto.
- Incluye bultos, marcas, contenido, pesos y medidas.
- Facilita el reconocimiento, la recepción y los seguros.
- Debe coincidir con factura, BL y pedimento.
- Pide que las cajas estén numeradas y marcadas.
@glos lista de empaque; bulto; peso bruto; peso neto
`);

C("6.4", `
@sit El contenedor de Marisol llegó, pero la naviera no lo libera: «Necesitamos el conocimiento de embarque original o la liberación electrónica». El proveedor todavía lo tiene porque Marisol no ha pagado el saldo.
@obj
- Explicar las tres funciones del conocimiento de embarque (BL).
- Distinguir tipos de BL: original, liberación electrónica, no negociable, madre e hijo.
- Revisar los datos de un BL y evitar retrasos en la liberación.
@exp
## Qué es
El **conocimiento de embarque** (se le conoce por la sigla **BL**, de su nombre en inglés) es el documento del transporte marítimo. Tiene tres funciones:
1. **Recibo:** prueba que la naviera recibió la mercancía (cantidad y estado aparente).
2. **Contrato:** contiene o evidencia el contrato de transporte.
3. **Título:** en su forma negociable, representa la mercancía: quien tiene el original endosado puede reclamarla.

## Tipos y formas
| Tipo | Qué significa |
|---|---|
| **BL original negociable** | Se emite en varios originales; hay que entregar uno para liberar la carga |
| **Liberación electrónica sin originales** | El embarcador entrega los originales en origen y la naviera libera en destino sin papeles; se usa mucho cuando el pago ya está hecho |
| **Carta de porte marítimo no negociable** | No es título; la carga se entrega al consignatario indicado sin presentar originales |
| **BL madre (de la naviera) y BL hijo (del agente de carga)** | En carga consolidada, la naviera emite uno al consolidador y este emite los suyos a cada cliente |
| **Consignatario «a la orden»** | El BL se transmite por endoso |

## Datos a revisar
Embarcador, consignatario, parte a notificar, buque y viaje, puertos de carga y descarga, número de contenedor y sello, descripción, bultos, peso bruto, volumen, flete pagado o por cobrar, número de originales, fecha de embarque. Deben coincidir con la factura, la lista de empaque y el pedimento.

## El BL y el pago
El BL original es una herramienta de **seguridad de pago**: el proveedor no entrega los originales hasta recibir el saldo. Por eso, si pagas el saldo tarde, la mercancía puede quedarse en el puerto generando almacenaje y demoras. Coordina el pago del saldo con la fecha de llegada.
> El BL es recibo, contrato y, en su forma negociable, la «llave» de tu mercancía.
@legal
Ley de Navegación y Comercio Marítimos (conocimiento de embarque). Ley Aduanera, arts. 20 y 36-A (información del transporte y documentos del despacho).
@diag D9
@ej
**Cómo resolvió Marisol.**
1. Pagó el saldo al proveedor el día que llegó el buque.
2. El proveedor pidió a la naviera la liberación electrónica, porque los originales tardarían días en llegar por mensajería.
3. La naviera liberó el BL en 24 horas y el agente aduanal continuó el despacho.
4. Para la siguiente compra, Marisol programa el pago del saldo una semana antes de la llegada.
@prac
Acuerda con tu proveedor, por escrito, cuándo liberará el BL (originales o liberación electrónica) en relación con el pago del saldo, y revisa el borrador del BL antes del zarpe.
@err
- Pagar el saldo tarde y generar almacenaje.
- No revisar el borrador: un consignatario equivocado retrasa la liberación.
- Confundir el número de BL madre con el BL hijo al declarar.
@act
Indica qué tipo de BL conviene: (a) ya pagaste el 100 % y quieres agilidad; (b) quieres que el proveedor no pueda entregar la carga a otro sin tu pago; (c) carga consolidada con otros clientes.
@sol
(a) Liberación electrónica o carta de porte marítimo no negociable. (b) BL original negociable, contra pago. (c) BL hijo emitido por el consolidador, ligado al BL madre.
@quiz
? ¿Cuáles son las tres funciones del conocimiento de embarque?
* Recibo, contrato y título representativo de la mercancía
- Factura, permiso y pedimento
- Seguro, pago y garantía
> En su forma negociable es título de la mercancía.
?v En carga consolidada existen un BL madre de la naviera y BL hijos del consolidador.
> Cada cliente recibe su BL hijo.
? ¿Qué puede pasar si pagas el saldo al proveedor después de que llega la mercancía?
- Nada
* La naviera no libera la carga y se generan almacenaje y demoras
- La aduana te regala el almacenaje
> El proveedor retiene el BL hasta recibir el pago.
? ¿Qué número de contenedor tiene un formato válido?
- 12345
* EJMU1234567 (4 letras y 7 dígitos)
- ABC
> Los contenedores se identifican con 4 letras y 7 dígitos.
?f La carta de porte marítimo no negociable es un título que se transmite por endoso.
> No es negociable: la carga se entrega al consignatario indicado.
@res
- El BL es recibo, contrato y título.
- Existen BL originales, liberación electrónica, no negociables, madre e hijos.
- Sus datos deben coincidir con factura, lista de empaque y pedimento.
- El proveedor suele retener el BL hasta el pago del saldo.
- Programa el pago para evitar retrasos.
@glos conocimiento de embarque; consignatario; BL madre; BL hijo; liberación electrónica
`);

C("6.5", `
@sit Sofía necesita unos frascos de muestra urgentes de Seúl. Los manda por avión y recibe un número de «guía aérea madre» y otro de «guía hija». ¿Cuál le da a su agente?
@obj
- Explicar qué es la guía aérea y en qué se diferencia del BL.
- Distinguir guía madre y guía hija.
- Saber qué datos revisar.
@exp
## Qué es
La **guía aérea** es el documento del transporte aéreo. Prueba el contrato de transporte y la recepción de la carga por la aerolínea. A diferencia del BL negociable, la guía aérea **no es un título negociable**: la carga se entrega al consignatario que aparece en ella.

## Madre e hija
- La **guía madre** la emite la aerolínea al agente de carga que consolida varios envíos.
- Las **guías hijas** las emite el agente de carga a cada cliente.
En el pedimento se declaran los datos de las guías conforme al Anexo 22; tu agente necesitará ambas.

## Datos a revisar
Remitente, consignatario, aeropuerto de origen y destino, número de bultos, peso bruto, **peso cobrable** (el mayor entre el real y el volumétrico), descripción, flete pagado o por cobrar, número de vuelo y fecha.

## Particularidades del aéreo
- **Rapidez:** la carga suele llegar en pocos días.
- **Costos por peso cobrable:** las cajas grandes y ligeras salen caras (lección 10.8).
- **Mercancías peligrosas:** baterías de litio, aerosoles, perfumes y químicos tienen restricciones especiales.
- **Almacenaje en el aeropuerto:** los recintos aéreos también cobran después de los días libres; como todo es rápido, conviene tener listos los documentos antes de que despegue el avión.
> Guía aérea = BL del avión, pero no negociable. Da a tu agente la guía madre y la hija.
@legal
Convenios internacionales de transporte aéreo y condiciones de las aerolíneas. Ley Aduanera, arts. 20 y 36-A; Anexo 22 de las RGCE (datos de guías en el pedimento).
@ej
**El envío de Sofía.**
1. 3 cajas, peso real 18 kg, medidas que dan 30 kg de peso volumétrico.
2. La aerolínea cobra 30 kg (el mayor).
3. Sofía envía a su agente la guía madre, la guía hija, la factura y la lista de empaque el día del vuelo.
4. Como son cosméticos, verifica antes con su agente los requisitos sanitarios para muestras.
@prac
Antes de enviar por avión, pregunta a tu agente de carga si tu mercancía es considerada peligrosa para el transporte aéreo (baterías, perfumes, aerosoles).
@err
- Dar solo la guía hija al agente aduanal.
- No considerar el peso volumétrico.
- Enviar mercancías peligrosas sin declararlas.
@act
Una caja de 20 kg reales tiene un peso volumétrico de 32 kg. ¿Qué peso se cobra y por qué?
@sol
32 kg: se cobra el mayor entre el peso real y el volumétrico, porque el espacio en el avión también es limitado.
@quiz
? ¿Quién emite la guía hija?
- La aerolínea
* El agente de carga que consolida
- La aduana
> La aerolínea emite la madre; el consolidador, las hijas.
?v La guía aérea no es un título negociable.
> La carga se entrega al consignatario indicado.
?n Peso real 20 kg y peso volumétrico 32 kg. ¿Cuántos kilos se cobran? | 32 | 0 | kg
> Se cobra el mayor.
? ¿Qué mercancías tienen restricciones especiales en el transporte aéreo?
* Baterías de litio, aerosoles y perfumes
- Libros
- Ropa de algodón
> Son mercancías peligrosas para el transporte aéreo.
?f En el pedimento basta declarar la guía hija sin importar la madre.
> El agente necesita la información de ambas conforme al Anexo 22.
@res
- La guía aérea es el documento del transporte aéreo y no es negociable.
- Hay guía madre (aerolínea) y guía hija (consolidador).
- Se cobra el peso mayor entre real y volumétrico.
- Las mercancías peligrosas tienen restricciones.
- Ten los documentos listos antes del vuelo.
@glos guía aérea; guía madre; guía hija; peso cobrable
`);

C("6.6", `
@sit El contenedor de Marisol ya está liberado en Manzanillo. El transportista que lo llevará a Guadalajara le pregunta: «¿Quién emite la Carta Porte, ustedes o nosotros?».
@obj
- Explicar qué es el complemento Carta Porte y cuándo se exige.
- Distinguir quién emite el CFDI con Carta Porte según el tipo de transporte.
- Incluir los datos de comercio exterior en la Carta Porte.
@exp
## Qué es
La **Carta Porte** es un **complemento** del comprobante fiscal digital (CFDI) que ampara el **traslado de mercancías en territorio nacional**: origen, destino, mercancías, vehículo, operador y, en comercio exterior, los datos aduaneros. La versión vigente es la {{tasa:cartaPorte}}.

## Quién la emite
| Situación | Comprobante |
|---|---|
| Contratas a un **transportista** para mover tu mercancía | El transportista emite un CFDI de **ingreso** (por su servicio) con complemento Carta Porte |
| Mueves la mercancía en **tus propios vehículos** | Tú emites un CFDI de **traslado** con complemento Carta Porte |
| Intermediarios o agentes de transporte | Según su papel, siguiendo las guías del SAT |

## Datos de comercio exterior
Cuando la mercancía viene de una importación, la Carta Porte incluye, entre otros datos, la indicación de que es transporte internacional o derivado de comercio exterior, el **régimen aduanero** y el **número de pedimento** que ampara la mercancía, además de la descripción, cantidad, peso y, cuando corresponda, la clave de producto del catálogo del SAT.

## Por qué importa
- Sin Carta Porte, la autoridad puede considerar que la mercancía no tiene comprobante de traslado y aplicar **multas** y hasta el **embargo precautorio** de la mercancía y del vehículo.
- Ayuda a demostrar la **legal estancia** de la mercancía: pedimento + Carta Porte forman una cadena documental.
!! Los catálogos y las guías de llenado del complemento cambian con frecuencia. Consulta la documentación técnica vigente del SAT.
> Pedimento para entrar al país; Carta Porte para moverte dentro de él.
@legal
Código Fiscal de la Federación, arts. 29 y 29-A (CFDI) y arts. 83 y 84 (infracciones y multas). Resolución Miscelánea Fiscal y documentación técnica del complemento Carta Porte del SAT.
@verif cartaPorte multaCartaPorte
@ej
**El traslado de Marisol.**
1. Contrata un transportista de Manzanillo a Guadalajara.
2. El transportista emite su CFDI de ingreso con complemento Carta Porte, con el número de pedimento, la descripción «licuadoras eléctricas», 500 bultos y 2,310 kg.
3. Marisol recibe una copia y la guarda en el expediente.
4. En una revisión carretera, el operador presenta la Carta Porte y una copia del pedimento.
@prac
Envía al transportista, antes de la recolección, el número de pedimento, la descripción, los bultos y el peso, para que emita la Carta Porte sin errores.
@err
- Mover mercancía importada sin Carta Porte.
- Datos de peso o bultos que no coinciden con el pedimento.
- Pensar que el pedimento sustituye a la Carta Porte en carretera.
@act
¿Quién emite la Carta Porte? (a) Ramiro lleva las refacciones en su camioneta de la frontera a su bodega. (b) Marisol contrata a un transportista para llevar su contenedor.
@sol
(a) Ramiro, con un CFDI de traslado con complemento Carta Porte. (b) El transportista, con su CFDI de ingreso con complemento Carta Porte.
@quiz
? ¿Qué ampara la Carta Porte?
* El traslado de mercancías en territorio nacional
- La entrada de la mercancía al país
- El pago de impuestos
> El pedimento ampara la entrada; la Carta Porte, el traslado.
? Si mueves tu mercancía en tus propios vehículos, ¿qué CFDI emites?
- Ninguno
* Un CFDI de traslado con complemento Carta Porte
- Un pedimento
> El propietario emite el CFDI de traslado.
?v En comercio exterior, la Carta Porte incluye el número de pedimento.
> Liga el traslado con la importación.
? ¿Qué versión del complemento Carta Porte está vigente?
- 1.0
* 3.1
- 5.0
> Verifica cambios en la documentación técnica del SAT.
?f Basta llevar una copia del pedimento en el camión; la Carta Porte no es necesaria.
> Se requiere el CFDI con complemento Carta Porte.
@res
- La Carta Porte es un complemento del CFDI para el traslado nacional.
- El transportista emite CFDI de ingreso; el dueño que usa sus vehículos, CFDI de traslado.
- Incluye datos de comercio exterior como el pedimento.
- Su falta genera multas y posible embargo.
- Envía los datos correctos al transportista antes de recoger.
@glos Carta Porte; CFDI de traslado; legal estancia
`);

C("6.7", `
@sit Ramiro le pide a su distribuidor de Texas «el certificado de origen del T-MEC». El distribuidor responde que no existe un formato oficial y le manda un texto en la factura. ¿Es válido?
@obj
- Explicar para qué sirve la prueba de origen.
- Describir la certificación de origen del T-MEC y sus datos mínimos.
- Conocer las pruebas de origen de otros tratados.
@exp
## Para qué sirve
La **prueba de origen** es el documento con el que se pide el **trato arancelario preferencial** de un tratado. Sin ella, aunque la mercancía sea originaria, pagas el arancel general. Es diferente de la **marca de país de origen** de la mercancía.

## T-MEC: la certificación de origen
- **No tiene formato oficial obligatorio.** Puede ir en la factura o en otro documento, en papel o electrónico.
- Puede emitirla el **exportador**, el **productor** o el **importador**.
- Debe contener ciertos **datos mínimos** (anexo del capítulo de procedimientos de origen del T-MEC), entre ellos:
| Dato mínimo |
|---|
| Quién certifica (exportador, productor o importador) |
| Datos del certificador, del exportador, del productor y del importador |
| Descripción y clasificación arancelaria de la mercancía (6 dígitos) |
| Criterio de origen que cumple |
| Periodo que cubre (si es para varios embarques) |
| Firma, fecha y una declaración de que la información es correcta |
- Puede cubrir **un embarque** o **varios embarques** de mercancías idénticas en un periodo de hasta 12 meses.
- El importador que pide la preferencia debe **tener la certificación** al momento de declararla y conservarla con la documentación de soporte.

## Otros tratados (ejemplos)
| Tratado | Prueba de origen habitual |
|---|---|
| TLCUEM (mientras no entre en vigor el nuevo acuerdo) | Certificado de circulación EUR.1 o declaración en factura (exportador autorizado o envíos de bajo valor) |
| CPTPP | Certificación de origen (sin formato obligatorio) |
| Japón | Certificado de origen o declaración de exportador autorizado |
| Acuerdos ALADI | Certificado de origen ALADI |
| Alianza del Pacífico y otros | Según el tratado |
Cada tratado tiene sus reglas de forma, idioma, vigencia y quién puede emitirla.

## Riesgos
Una certificación falsa o sin sustento hace que la autoridad **niegue la preferencia** en una verificación: pagas el arancel general, actualizaciones, recargos y multas, y puede haber consecuencias en el padrón. Pide al exportador la información que respalde el origen, sobre todo si es un distribuidor y no el fabricante.
> La preferencia arancelaria se gana con dos cosas: que la mercancía sea originaria y que tengas una prueba de origen válida.
@legal
T-MEC, capítulo 5 (procedimientos de origen) y su anexo de datos mínimos. Reglamentaciones uniformes publicadas por México. Ley Aduanera, arts. 36-A y 59, fracción II. Tratados respectivos.
@verif tmec agm
@ej
**El texto que mandó el distribuidor de Ramiro.** Incluía: certificador (exportador), datos del exportador, del productor y del importador, descripción y clasificación de 6 dígitos de las balatas, criterio de origen, periodo de 12 meses, firma y declaración.
1. Ramiro verifica que estén todos los datos mínimos: sí.
2. Pregunta al distribuidor cómo sabe que las balatas son originarias: el fabricante estadounidense le dio su propia certificación.
3. Guarda ambos documentos en el expediente.
4. Su agente declara el trato preferencial T-MEC.
@prac
Haz una lista de los datos mínimos de la certificación T-MEC y revísala cada vez que recibas una. Pide al distribuidor la certificación del fabricante si él no produce la mercancía.
@err
- Pensar que «comprado en EE. UU.» significa «originario».
- Aceptar certificaciones incompletas.
- Pedir la preferencia sin tener la prueba de origen al momento de declarar.
@act
Revisa esta certificación: «Certifico que las mercancías son originarias. Firma». ¿Qué le falta según el T-MEC?
@sol
Le faltan: quién certifica (calidad), datos del certificador, exportador, productor e importador, descripción y clasificación, criterio de origen, periodo (si aplica) y fecha.
@quiz
? ¿Para qué sirve la prueba de origen?
* Para pedir el trato arancelario preferencial de un tratado
- Para pagar el flete
- Para obtener el padrón
> Sin ella se paga el arancel general.
?v En el T-MEC la certificación de origen no tiene un formato oficial obligatorio.
> Puede ir en la factura u otro documento con los datos mínimos.
? ¿Quién puede emitir la certificación de origen del T-MEC?
- Solo la aduana mexicana
* El exportador, el productor o el importador
- Solo un notario
> El T-MEC permite que la emitan esos tres.
? ¿Qué prueba de origen se usa habitualmente con el TLCUEM vigente?
- Una Carta Porte
* El EUR.1 o una declaración en factura
- Un BL
> Mientras no entre en vigor el nuevo acuerdo.
?f Toda mercancía comprada en Estados Unidos es originaria del T-MEC.
> Puede ser fabricada en un país sin tratado.
@res
- La prueba de origen permite pedir la preferencia arancelaria.
- En el T-MEC no hay formato obligatorio, pero sí datos mínimos.
- La emiten exportador, productor o importador; puede cubrir hasta 12 meses.
- Otros tratados usan EUR.1, certificados o declaraciones.
- Una prueba falsa o sin sustento hace perder la preferencia con sanciones.
@glos prueba de origen; certificación de origen; trato arancelario preferencial; EUR.1
`);

C("6.8", `
@sit El agente de Sofía le dice: «Ahora la manifestación de valor se presenta en forma electrónica por la ventanilla única; necesito tus datos de los pagos al proveedor, fletes y seguros». Sofía pensaba que la factura bastaba.
@obj
- Explicar qué es la manifestación de valor y por qué es obligatoria.
- Conocer la transición a la Manifestación de Valor Electrónica (MVE) en la VUTCE.
- Reunir la información que exige.
@exp
## Qué es
La **manifestación de valor** es la declaración del importador sobre los **elementos que determinan el valor en aduana**: precio pagado, método de valoración, vinculación con el vendedor, incrementables (fletes, seguros, comisiones, regalías) y otros ajustes. La obligación existe desde hace años en la Ley Aduanera (art. 59, fracción III). Lo nuevo es su presentación **electrónica y estructurada**.

## De papel a electrónica
- Antes se presentaba en un formato (conocido como «E2») que el importador firmaba y entregaba al agente.
- La autoridad estableció la **Manifestación de Valor Electrónica (MVE)**, que se transmite por la **ventanilla única** con la e.firma del importador o de su representante, y se relaciona con el pedimento.
- La ventanilla única **VUCEM** se transforma en la **VUTCE** (Ventanilla Única de Trámites de Comercio Exterior) por decreto de mayo de 2026.
- La obligatoriedad de la MVE se **pospuso varias veces** durante 2026. El último reporte consultado describe una entrada en vigor **escalonada por régimen**, de noviembre de 2026 a enero de 2027. **Verifica el calendario vigente** en la ANAM y en las RGCE.

## Información que suele requerir
| Información | Ejemplo |
|---|---|
| Datos del importador y del vendedor | RFC, nombre, domicilio |
| Factura o documento de valor | Número, fecha, moneda, monto |
| Método de valoración | Valor de transacción (el más común) |
| Vinculación | Si comprador y vendedor están vinculados y si influyó en el precio |
| Precio pagado | Formas y fechas de pago (anticipos, saldos) |
| Incrementables | Flete, seguro, comisiones, embalajes, regalías |
| Decrementables | Conceptos que se pueden restar si están desglosados |
| Otros documentos | Contratos, comprobantes de pago |

## El acuse de valor (COVE)
Además, la información de la factura se transmite electrónicamente y genera un **acuse de valor** (conocido como **COVE**), cuyo número se declara en el pedimento. La MVE y el acuse de valor son piezas distintas del control del valor.

## Por qué la autoridad insiste
El valor es la base de los impuestos. La MVE le da a la autoridad información estructurada para detectar **subvaluación** y cruzarla con pagos bancarios y otras fuentes. Declarar con cuidado te protege.
> Prepara una carpeta del valor por embarque: factura, comprobantes de pago, flete, seguro y cualquier otro pago relacionado con la mercancía.
@legal
Ley Aduanera, arts. 59, fracción III, y 64 a 78 (valor). RGCE 2026 y sus modificaciones (MVE y calendario). Decreto de la VUTCE (DOF, mayo de 2026).
@verif mve vutce
@ej
**La MVE de Sofía (datos ficticios).**
1. Factura: 6,000 USD, 15 de agosto de 2026, Incoterm FOB Busan.
2. Pagos: anticipo de 1,800 USD el 1 de agosto y saldo de 4,200 USD el 20 de agosto.
3. Vinculación: no hay.
4. Incrementables: flete marítimo 900 USD y seguro 45 USD.
5. Método: valor de transacción.
6. Su agente prepara la MVE y Sofía la firma con su e.firma en la ventanilla única.
@prac
Guarda los comprobantes de pago al proveedor con el número de factura en el concepto de la transferencia: facilita demostrar el precio pagado.
@err
- Declarar un precio distinto al que muestran tus transferencias.
- Olvidar incrementables como el flete o las comisiones.
- No declarar la vinculación con un proveedor relacionado.
- Confiar en fechas de obligatoriedad viejas.
@act
Enumera cinco datos o documentos que tendrías que reunir para la manifestación de valor de tu próximo embarque.
@sol
Por ejemplo: factura comercial, comprobantes de pago (anticipo y saldo), factura del flete, póliza del seguro y declaración sobre vinculación con el proveedor.
@quiz
? ¿Qué declara la manifestación de valor?
* Los elementos que determinan el valor en aduana
- El peso del contenedor
- El color de la mercancía
> Precio, método, vinculación e incrementables.
?v La obligación de presentar la manifestación de valor existía antes de la MVE; lo nuevo es su presentación electrónica.
> Está en el art. 59, fracción III, de la Ley Aduanera.
? ¿Cómo se llama la ventanilla única que sustituye a la VUCEM?
- SNICE
* VUTCE
- SIDOF
> Ventanilla Única de Trámites de Comercio Exterior.
? ¿Qué genera la transmisión electrónica de la información de la factura?
* El acuse de valor (COVE)
- La Carta Porte
- El padrón
> Su número se declara en el pedimento.
?f Las fechas de obligatoriedad de la MVE nunca se modificaron.
> Se pospusieron varias veces: verifica el calendario vigente.
@res
- La manifestación de valor declara precio, método, vinculación e incrementables.
- Ahora se presenta como MVE por la ventanilla única (VUTCE).
- Su obligatoriedad se escalonó y pospuso: verifica el calendario.
- El acuse de valor (COVE) se declara en el pedimento.
- Ten una carpeta del valor con pagos, flete y seguro.
@glos manifestación de valor; MVE; VUTCE; COVE; vinculación
`);

C("6.9", `
@sit Marisol recibe por fin el pedimento de su primera importación: dos páginas llenas de claves y números. Quiere entender cada campo para revisar que todo esté bien.
@obj
- Identificar las partes de un pedimento: encabezado, datos del importador, valores, liquidación, partidas e identificadores.
- Interpretar las claves principales con el Anexo 22.
- Revisar un pedimento para detectar errores antes de pagarlo.
@exp
## Qué es
El **pedimento** es la declaración aduanera en la que se informa a la autoridad la mercancía, su valor, su origen, su clasificación, las contribuciones y el cumplimiento de regulaciones. Se elabora conforme al **formato oficial** (Anexo 1) y su **instructivo de llenado** con claves (**Anexo 22** de las RGCE). El agente aduanal lo transmite y lo firma electrónicamente; se valida, se paga y se presenta a la aduana.

## El número de pedimento
Tiene **15 dígitos**: los dos últimos dígitos del año de validación, la clave de la aduana de despacho (2), la patente del agente aduanal (4) y un número consecutivo (7), cuyo primer dígito corresponde al último dígito del año.

## Partes principales
| Parte | Qué contiene |
|---|---|
| **Encabezado** | Tipo de operación (IMP), **clave de pedimento** (por ejemplo, A1 para la definitiva), régimen, tipo de cambio, peso bruto, aduana de entrada y de despacho, medios de transporte |
| **Importador** | RFC, nombre, domicilio |
| **Valores** | Valor en dólares, **valor en aduana**, precio pagado o valor comercial |
| **Incrementables** | Fletes, seguros, embalajes y otros |
| **Fechas** | De entrada y de pago, entre otras |
| **Cuadro de liquidación** | Contribuciones a pagar con su clave y forma de pago: DTA, IGI, IVA, IEPS, cuotas compensatorias, prevalidación |
| **Proveedor y factura** | Datos del vendedor, número de factura o acuse de valor, Incoterm |
| **Transporte** | Identificación, BL o guía, contenedores |
| **Identificadores** | Claves que indican situaciones especiales (tratados, programas, NOM, permisos) |
| **Partidas** | Por cada mercancía distinta: fracción, NICO, descripción, cantidades y unidades, país de origen y vendedor, método de valoración, vinculación, valor, precio unitario, tasas, permisos e identificadores |
| **Certificación** | Firma electrónica del agente, acuse de validación y certificación del pago bancario |

## Claves de pedimento frecuentes
| Clave | Uso general |
|---|---|
| A1 | Importación o exportación definitiva |
| IN | Importación temporal de bienes para elaboración o transformación (IMMEX) |
| R1 | Rectificación de pedimento |
| V1 | Operaciones virtuales (transferencias) |
Hay muchas más: consulta el Anexo 22 vigente.

## Cómo revisarlo antes de pagar
1. RFC y nombre del importador correctos.
2. Fracción, NICO y descripción de cada partida.
3. Cantidades, unidades y pesos iguales a factura, lista de empaque y BL.
4. Valor en dólares, tipo de cambio, valor en aduana e incrementables.
5. País de origen y, si aplica, identificador del tratado.
6. Tasas y montos del cuadro de liquidación.
7. Permisos, NOM e identificadores.
> Pide a tu agente el pedimento en borrador o «prevalidación» y revísalo con esta lista antes del pago.
@legal
Ley Aduanera, arts. 36 y 36-A (pedimento y documentos). RGCE 2026: Anexo 1 (formato) y Anexo 22 (instructivo de llenado y claves), con sus modificaciones de 2026.
@verif prevalidacion dtaMillar iva
@diag D7
@ej
**Marisol revisa su borrador (ficticio).**
1. Encabezado: IMP, clave A1, régimen IMD, tipo de cambio 18.5, peso 2,310 kg: coincide con el BL.
2. Partida 1: fracción 8509.40.xx con NICO, 2,000 piezas, origen China.
3. Valor en aduana: $714,387 (redondeado), con fletes y seguros declarados.
4. Liquidación: DTA $5,715, IGI $142,877, IVA $138,077, prevalidación $350.
5. Encuentra un error: el peso neto de la partida no coincide con la lista de empaque. Lo corrigen antes de pagar.
@prac
Guarda una «lista de revisión del pedimento» y úsala con cada borrador. Revisar diez minutos antes de pagar evita una rectificación o una multa.
@err
- No revisar el pedimento porque «eso lo hace el agente».
- Pesos y cantidades que no coinciden con los documentos.
- Olvidar el identificador del tratado y pagar el arancel general.
- RFC con un dígito equivocado.
@act
Abre el diagrama D7 y toca cada campo. Luego escribe qué revisarías en: número de pedimento, cuadro de liquidación y partida.
@sol
Número: que corresponda al año, aduana, patente y consecutivo. Liquidación: que las tasas y montos sean los correctos y estén todos los conceptos. Partida: fracción, NICO, descripción, cantidades, unidades, origen, valor y regulaciones.
@quiz
? ¿Cuántos dígitos tiene el número de pedimento?
- 8
* 15
- 22
> Año (2), aduana (2), patente (4) y consecutivo (7).
? ¿Qué clave de pedimento corresponde, en general, a la importación definitiva?
* A1
- R1
- V1
> A1 es la clave más común para definitivas.
?v El Anexo 22 de las RGCE contiene el instructivo de llenado y las claves del pedimento.
> Se modifica con frecuencia.
? ¿Dónde aparecen las contribuciones a pagar?
- En el encabezado
* En el cuadro de liquidación
- En los identificadores
> El cuadro de liquidación resume DTA, IGI, IVA y demás.
?f Cada mercancía distinta puede declararse en la misma partida que las demás sin importar su fracción.
> Cada fracción distinta va en su propia partida.
@res
- El pedimento es la declaración aduanera; se rige por los anexos 1 y 22.
- Su número tiene 15 dígitos.
- Tiene encabezado, importador, valores, liquidación, partidas e identificadores.
- A1 es la clave general de la definitiva.
- Revisa el borrador antes de pagar.
@glos pedimento; clave de pedimento; cuadro de liquidación; partida del pedimento; identificador; Anexo 22
`);

C("6.10", `
@sit Las bocinas Bluetooth que quiere importar Ramiro necesitan «certificado NOM y homologación». Su agente le dice que, sin esos números, no puede ni llenar el pedimento.
@obj
- Identificar los documentos que acreditan regulaciones no arancelarias.
- Saber cómo se declaran en el pedimento.
- Planear su obtención antes del embarque.
@exp
## Qué son
Cuando una fracción tiene regulaciones no arancelarias, el importador debe demostrar su cumplimiento con un **documento**: permiso, aviso, certificado, constancia o dictamen. En el pedimento se declaran mediante **claves de permiso**, **números de documento** e **identificadores** (Anexo 22).

## Documentos frecuentes
| Regulación | Documento | Quién lo emite |
|---|---|---|
| NOM de seguridad o eficiencia | Certificado NOM | Organismo de certificación |
| NOM de etiquetado | Constancia o dictamen, o etiquetado en origen | Unidad de verificación (según el caso) |
| Permiso previo | Permiso de importación | Secretaría de Economía |
| Aviso automático | Aviso | Secretaría de Economía |
| Requisitos sanitarios | Permiso sanitario, aviso de funcionamiento, certificado | COFEPRIS |
| Sanidad vegetal o animal | Certificado fito o zoosanitario de origen y de importación | Autoridad del país de origen y SENASICA |
| Especies, residuos | Permisos y certificados | SEMARNAT |
| Telecomunicaciones | Certificado de homologación | Autoridad de telecomunicaciones |
| Cupo | Certificado de cupo | Secretaría de Economía |

## Electrónicos y en papel
Muchos permisos se tramitan y verifican de forma electrónica en la ventanilla única: la aduana valida su existencia y su saldo (por ejemplo, la cantidad autorizada). Otros se presentan como documentos digitalizados en el expediente electrónico del pedimento.

## Planeación
- Algunos documentos se obtienen **por modelo** (certificados NOM) y sirven para varias importaciones; otros **por operación** (algunos permisos sanitarios).
- Pueden tardar **semanas**. Inícialos en paralelo con la negociación.
- Revisa la **vigencia** y el **titular**: deben estar a nombre del importador o de quien permitan las reglas.
> Sin el documento de la regulación no hay pedimento correcto. Consíguelo antes de embarcar.
@legal
Ley de Comercio Exterior, arts. 15 a 26. Ley Aduanera, art. 36-A, fracción I, inciso c). Acuerdo de reglas y criterios de comercio exterior de la SE y acuerdos de cada dependencia. Anexo 22 de las RGCE.
@verif anexoNom
@ej
**Las bocinas de Ramiro.**
1. Certificado NOM de seguridad e información comercial para el modelo (organismo de certificación).
2. Certificado de homologación de telecomunicaciones (por usar Bluetooth).
3. Su agente declara en la partida las claves de los documentos y sus números.
4. Ramiro guarda copias en el expediente y anota la vigencia de cada certificado.
@prac
Haz una matriz producto–regulación–documento–vigencia–titular. Revísala antes de cada pedido.
@err
- Iniciar los trámites cuando la mercancía ya viene en camino.
- Usar un certificado a nombre de otra empresa.
- No revisar la vigencia o el saldo de un permiso.
@act
Indica qué documento necesitarías: (a) importar maíz bajo cupo; (b) un juguete con NOM de seguridad; (c) carne de res; (d) maquinaria usada que requiere permiso previo.
@sol
(a) Certificado de cupo. (b) Certificado NOM o el documento que acepte la NOM aplicable. (c) Certificado zoosanitario y requisitos de SENASICA. (d) Permiso previo de la SE.
@quiz
? ¿Cómo se declara en el pedimento el cumplimiento de una regulación?
* Con claves de permiso, números de documento e identificadores
- Con una nota a mano
- No se declara
> El Anexo 22 indica las claves.
? ¿Quién emite el certificado NOM?
- La naviera
* Un organismo de certificación
- El banco
> Con base en pruebas de laboratorio.
?v Algunos certificados NOM se obtienen por modelo y sirven para varias importaciones.
> Otros documentos se obtienen por operación.
? ¿Cuándo conviene iniciar estos trámites?
* En paralelo con la negociación, antes del embarque
- Cuando llega la mercancía
- Después de venderla
> Pueden tardar semanas.
?f Puedes usar un certificado NOM a nombre de otra empresa sin restricción.
> Debe estar a nombre del importador o de quien permitan las reglas.
@res
- Las regulaciones se demuestran con permisos, certificados, constancias o dictámenes.
- Se declaran en el pedimento con claves e identificadores.
- Muchos se validan electrónicamente.
- Algunos son por modelo y otros por operación.
- Revisa vigencia y titular, y tramítalos antes del embarque.
@glos certificado NOM; permiso previo; aviso automático; certificado de homologación
`);

C("6.11", `
@sit Dos años después de su primera importación, Ramiro recibe una carta de la autoridad que pide «la documentación que ampare la legal importación y el valor de las mercancías del pedimento 26 …». Por suerte, tiene todo en una carpeta.
@obj
- Organizar el expediente de cada importación.
- Conocer los plazos de conservación.
- Saber cómo demostrar la legal estancia de mercancías en una revisión.
@exp
## Qué guardar
| Grupo | Documentos |
|---|---|
| Aduanero | Pedimento con certificación de pago, acuse de valor, manifestación de valor, rectificaciones |
| Comercial | Factura comercial, lista de empaque, orden de compra o contrato, factura proforma |
| Transporte | BL o guía aérea, Carta Porte, facturas de fletes y seguros |
| Origen | Prueba de origen y su soporte |
| Regulaciones | Certificados NOM, permisos, avisos, constancias |
| Pagos | Transferencias al proveedor, cuenta de gastos del agente, comprobantes bancarios |
| Contable | Registro en contabilidad, CFDI relacionados |

## Cuánto tiempo
La regla general del Código Fiscal es conservar la contabilidad y la documentación relacionada durante **{{tasa:conservacion}}**, contados a partir de la fecha en que se presentó la declaración del ejercicio correspondiente; hay supuestos con plazos mayores (por ejemplo, cuando hay activos fijos o procedimientos en curso). En comercio exterior, la documentación del pedimento forma parte de esa contabilidad.

## La legal estancia
Si la autoridad encuentra mercancía extranjera en tu bodega o en tránsito, debes demostrar que se **importó legalmente**: con el pedimento, o con la factura de un proveedor nacional que la importó, según el caso. Sin ello, puede presumirse contrabando y embargarse la mercancía.

## Cómo organizarlo
- Una carpeta digital por pedimento, nombrada con su número.
- Un índice o lista de verificación al inicio.
- Respaldo en la nube y copia local.
- Relación entre pedimento y lotes de inventario: así puedes demostrar qué mercancía corresponde a qué importación.
- Pide a tu agente aduanal que te entregue su expediente electrónico al cerrar cada operación.
> Si no puedes demostrarlo con documentos, para la autoridad no ocurrió así.
@legal
Código Fiscal de la Federación, art. 30 (conservación) y art. 28 (contabilidad). Ley Aduanera, arts. 59, 146 (legal estancia) y 162 (obligaciones del agente de conservar documentos).
@verif conservacion
@ej
**La respuesta de Ramiro.** En un día envía: pedimento con pago, factura, certificación de origen T-MEC, Carta Porte, transferencia al distribuidor, cuenta de gastos del agente y el registro contable. La autoridad no encuentra observaciones.
@prac
Haz una prueba: elige un pedimento al azar y verifica que puedes reunir todo su expediente en menos de una hora.
@err
- Tener los documentos dispersos entre correos.
- No relacionar el inventario con los pedimentos.
- Desechar documentos antes del plazo legal.
@act
Diseña la estructura de carpetas para guardar tus importaciones (nombres de carpetas y archivos).
@sol
Por ejemplo: «2026 > 26-47-3999-6000123 > 01-pedimento.pdf, 02-factura.pdf, 03-lista-empaque.pdf, 04-BL.pdf, 05-origen.pdf, 06-NOM.pdf, 07-pagos.pdf, 08-carta-porte.pdf, 09-cuenta-gastos.pdf». Lo importante es que sea uniforme y fácil de encontrar.
@quiz
? ¿Cuál es el plazo general de conservación de la contabilidad según el Código Fiscal?
* 5 años
- 6 meses
- 1 año
> Hay supuestos con plazos mayores.
?v Si no puedes demostrar la legal estancia de mercancía extranjera, puede presumirse contrabando.
> El pedimento o la factura nacional la demuestran.
? ¿Qué documento demuestra el precio pagado al proveedor?
- El BL
* La transferencia bancaria
- La Carta Porte
> Los comprobantes de pago respaldan el valor.
? ¿Cómo conviene nombrar la carpeta de cada importación?
* Con el número de pedimento
- Con el color de la mercancía
- Con la fecha de tu cumpleaños
> Facilita encontrarla en una revisión.
?f El agente aduanal guarda los documentos, así que el importador puede deshacerse de los suyos.
> El importador debe conservar su propio expediente.
@res
- Guarda documentos aduaneros, comerciales, de transporte, origen, regulaciones y pagos.
- El plazo general de conservación es de 5 años.
- La legal estancia se demuestra con documentos.
- Organiza una carpeta por pedimento con índice y respaldo.
- Relaciona inventario y pedimentos.
@glos expediente de importación; legal estancia; conservación de la contabilidad
`);

Q("M6", `
? ¿Qué documento declara a la aduana la mercancía, el valor y las contribuciones?
* El pedimento
- La factura proforma
- La lista de empaque
> El pedimento es la declaración aduanera.
?v La liberación electrónica permite liberar la carga sin presentar originales del BL en destino.
> Se usa cuando el pago ya está hecho.
? ¿Qué parte del pedimento contiene la fracción y el NICO?
- El encabezado
* Las partidas
- La certificación del banco
> Cada partida declara su fracción y NICO.
? En el T-MEC, la certificación de origen puede cubrir varios embarques de mercancías idénticas por…
* Hasta 12 meses
- 10 años
- Un día
> Es la certificación por un periodo.
?f La MVE sustituye al pedimento.
> Son documentos distintos y complementarios.
`);
