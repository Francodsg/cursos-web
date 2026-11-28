// Módulo 7. Valor en aduana.
C("7.1", `
@sit Marisol pagó 36,000 USD por sus licuadoras. Su agente le dice que el valor en aduana es de 38,615.50 USD. «¿De dónde salen los 2,615.50 de más?», pregunta.
@obj
- Definir el valor en aduana y explicar por qué es la base de los impuestos.
- Distinguir valor de factura, valor en aduana y valor comercial.
- Conocer el marco internacional (Acuerdo de Valoración de la OMC) y nacional.
@exp
## Qué es
El **valor en aduana** es la base gravable del impuesto general de importación y del DTA ad valorem, y forma parte de la base del IVA. En México se determina conforme a la Ley Aduanera (arts. 64 a 78), que sigue el **Acuerdo de Valoración en Aduana de la Organización Mundial del Comercio**.

## La regla principal
El valor en aduana es el **valor de transacción**: el **precio pagado o por pagar** por la mercancía, más ciertos **ajustes** (incrementables), siempre que se cumplan algunas condiciones. Si no se puede usar, se aplican **métodos secundarios** en orden.

## Factura, aduana y comercio
| Concepto | Qué es |
|---|---|
| **Valor de la factura** | Lo que dice la factura (depende del Incoterm) |
| **Precio pagado o por pagar** | Todo lo que el comprador paga al vendedor por la mercancía, incluidos pagos indirectos |
| **Valor en aduana** | Precio pagado + incrementables (flete y seguro hasta el lugar de entrada, comisiones, etc.) |
| **Valor comercial** | Se usa en ciertos campos y operaciones; no es la base del IGI en una definitiva |

## El lugar de entrada
En México, el valor en aduana incluye el **transporte y el seguro hasta que la mercancía llega al lugar de entrada** al territorio nacional (por ejemplo, el puerto de Manzanillo o el cruce fronterizo). Lo que pagas **después** (transporte de Manzanillo a Guadalajara) no forma parte del valor en aduana, si está desglosado.

## Por qué importa tanto
- Un valor mal determinado cambia el IGI, el DTA y el IVA.
- Declarar de menos es **subvaluación**: multas, embargo e incluso delito.
- Declarar de más hace pagar impuestos innecesarios.
> Valor en aduana = lo que pagas por la mercancía + lo que cuesta traerla hasta la frontera o el puerto mexicano (y otros ajustes).
@legal
Ley Aduanera, arts. 64 a 78. Acuerdo relativo a la aplicación del artículo VII del GATT de 1994 (Acuerdo de Valoración en Aduana, OMC).
@ej
**Los 2,615.50 USD de Marisol.**
1. Compró FOB Shenzhen: el precio no incluye flete ni seguro marítimos.
2. Flete Shenzhen–Manzanillo: 2,500 USD.
3. Seguro: 0.3 % × (36,000 + 2,500) = 115.50 USD.
4. Valor en aduana: 36,000 + 2,500 + 115.50 = 38,615.50 USD.
5. Con tipo de cambio 18.50 (ejemplo): $714,386.75.
@herr C2
@prac
Pide siempre la factura del flete y la póliza del seguro: son la prueba de los incrementables. Si no tienes el dato real del seguro, pregunta a tu agente cómo se determina conforme a las reglas.
@err
- Declarar solo el valor de la factura FOB.
- Sumar el flete nacional (después de la entrada) al valor en aduana.
- Confundir valor comercial con valor en aduana.
@act
Una factura CIF Manzanillo dice 20,000 USD. ¿Hay que sumar flete y seguro marítimos?
@sol
No: el precio CIF ya incluye flete y seguro hasta Manzanillo (lugar de entrada). Solo se sumarían otros incrementables si los hubiera (comisiones, regalías, embalajes no incluidos).
@quiz
? ¿Cuál es la regla principal para determinar el valor en aduana?
* El valor de transacción: precio pagado más ajustes
- El precio de venta en México
- El valor que el importador prefiera
> Así lo establece la Ley Aduanera conforme a la OMC.
?n FOB 36,000 USD, flete 2,500 USD y seguro 115.50 USD. ¿Cuál es el valor en aduana en dólares? | 38615.5 | 0.1 | USD
> 36,000 + 2,500 + 115.50 = 38,615.50.
?v El flete nacional después del lugar de entrada no forma parte del valor en aduana si está desglosado.
> Solo se incluye el transporte hasta el lugar de entrada.
? ¿Qué acuerdo internacional sigue México para el valor en aduana?
- El T-MEC
* El Acuerdo de Valoración en Aduana de la OMC
- El Acuerdo de París
> Los arts. 64 a 78 de la Ley Aduanera lo incorporan.
?f Declarar un valor en aduana menor al real es una forma legal de ahorrar.
> Es subvaluación.
@res
- El valor en aduana es la base del IGI y del DTA y forma parte de la base del IVA.
- Se determina con el valor de transacción más ajustes.
- Incluye flete y seguro hasta el lugar de entrada.
- Lo posterior a la entrada no se incluye si está desglosado.
- Los errores de valor generan multas o pagos innecesarios.
@glos valor en aduana; valor de transacción; precio pagado o por pagar; Acuerdo de Valoración
`);

C("7.2", `
@sit El proveedor de Sofía es una empresa coreana cuyo dueño es socio de la empresa de Sofía. Su agente le pregunta: «¿Hay vinculación? ¿Influyó en el precio?». Sofía no sabía que eso importaba.
@obj
- Explicar qué es el valor de transacción.
- Enumerar las condiciones para poder usarlo.
- Reconocer los pagos indirectos que forman parte del precio.
@exp
## Qué es
El **valor de transacción** es el precio pagado o por pagar por las mercancías cuando se **venden para su exportación a México**, ajustado con los incrementables. Es el método que se usa en la gran mayoría de las importaciones.

## Precio pagado o por pagar
Incluye **todos los pagos** que el comprador hace o hará al vendedor, o a un tercero en beneficio del vendedor, por la mercancía:
- Pagos directos (anticipos y saldo).
- Pagos indirectos: por ejemplo, saldar una deuda del vendedor, pagar a un tercero por cuenta del vendedor o compensar con otra operación.

## Condiciones para usarlo
Se puede usar el valor de transacción si se cumplen, en general, estas condiciones:
| Condición | Ejemplo de incumplimiento |
|---|---|
| No hay **restricciones** a la cesión o uso de la mercancía (salvo las legales, las de zona geográfica de reventa o las que no afectan sustancialmente el valor) | El vendedor prohíbe vender la mercancía salvo a un cliente que él designa |
| La venta o el precio no dependen de **condiciones o contraprestaciones** que no puedan cuantificarse | El precio depende de que compres otro producto a un precio que no se puede valorar |
| No revierte al vendedor parte del producto de una **reventa** posterior, salvo que se pueda ajustar | Debes entregar al vendedor un porcentaje de tus ventas no cuantificado |
| No hay **vinculación**, o si la hay, **no influyó** en el precio | Precio especial porque el vendedor es tu socio |

## La vinculación
Comprador y vendedor están **vinculados** en situaciones como: ser socios, directivos el uno del otro, relación de empleo, que una persona controle a ambas, o ser familiares, entre otras (art. 68). La vinculación no impide usar el valor de transacción si **no influyó en el precio**; por ejemplo, si el precio es igual al que el vendedor cobra a compradores no vinculados. Debe declararse.
> El valor de transacción funciona en casi todas las compras normales entre partes independientes. Las excepciones son restricciones, condiciones no cuantificables, reversiones y vinculación con influencia en el precio.
@legal
Ley Aduanera, arts. 64 (valor de transacción), 67 (condiciones) y 68 (vinculación).
@ej
**El caso de Sofía.**
1. Hay vinculación: el dueño del proveedor es socio de su empresa.
2. Sofía demuestra que el proveedor cobra el mismo precio por unidad a otros distribuidores independientes (presenta facturas a terceros).
3. Conclusión: la vinculación no influyó; puede usar el valor de transacción.
4. Declara la vinculación en la manifestación de valor y conserva la evidencia.
@prac
Si compras a una empresa relacionada, prepara desde el inicio pruebas de que el precio es de mercado: listas de precios, facturas a terceros, estudios de precios.
@err
- No declarar la vinculación.
- Ignorar pagos indirectos al proveedor.
- Aceptar restricciones de reventa que afectan el valor sin analizarlas.
@act
¿Se puede usar el valor de transacción? (a) Compra normal a un fabricante independiente; (b) el proveedor te cobra menos porque es tu hermano, y a otros les cobra más; (c) además del precio, pagas al proveedor el 5 % de tus ventas futuras.
@sol
(a) Sí. (b) No, porque la vinculación influyó en el precio: se recurre a métodos secundarios. (c) Puede usarse si ese 5 % se puede cuantificar y ajustar como incrementable; si no, no.
@quiz
? ¿Qué incluye el precio pagado o por pagar?
* Todos los pagos directos e indirectos al vendedor o en su beneficio por la mercancía
- Solo el anticipo
- El precio de venta en México
> Los pagos indirectos también cuentan.
?v La vinculación entre comprador y vendedor no impide usar el valor de transacción si no influyó en el precio.
> Debe declararse y demostrarse.
? ¿Qué artículo de la Ley Aduanera define la vinculación?
- Artículo 10
* Artículo 68
- Artículo 176
> El art. 68 enumera los supuestos.
? ¿Cuál impide usar el valor de transacción?
- Que el precio esté en dólares
* Que el precio dependa de condiciones que no pueden cuantificarse
- Que el pago sea por transferencia
> Es una de las condiciones del art. 67.
?f Si el proveedor es tu socio, nunca puedes usar el valor de transacción.
> Puedes, si demuestras que la vinculación no influyó.
@res
- El valor de transacción es el método principal.
- El precio incluye pagos directos e indirectos.
- Se requieren condiciones: sin restricciones relevantes, sin condiciones no cuantificables, sin reversiones no ajustadas.
- La vinculación debe declararse y no debe influir en el precio.
- Prepara pruebas de precio de mercado si compras a partes relacionadas.
@glos valor de transacción; vinculación; pago indirecto
`);

C("7.3", `
@sit Ramiro paga a un comisionista en Texas que le busca proveedores, y Marisol pagó a una empresa diseñadora por el molde de sus licuadoras con su marca. ¿Esos pagos se suman al valor en aduana?
@obj
- Identificar los incrementables del valor en aduana.
- Distinguir comisiones de venta y de compra.
- Calcular un valor en aduana con varios incrementables.
@exp
## Qué son
Los **incrementables** son conceptos que se suman al precio pagado para formar el valor en aduana, **si no están ya incluidos** en el precio (Ley Aduanera, art. 65).

## Los principales
| Incrementable | Ejemplo | Comentario |
|---|---|---|
| **Transporte** hasta el lugar de entrada | Flete marítimo, aéreo o terrestre | Incluye gastos de carga, descarga y manejo relacionados |
| **Seguro** hasta el lugar de entrada | Póliza de transporte | Si se contrató |
| **Comisiones y gastos de corretaje** | Comisión a un agente del vendedor | Excepto las **comisiones de compra** (las que pagas a tu propio agente que te representa al comprar) |
| **Envases y embalajes** | Cajas especiales pagadas aparte | Si no están en el precio |
| **Bienes y servicios suministrados por el comprador** | Moldes, herramientas, diseños, materiales que el comprador da gratis o a menor costo al productor | Su valor prorrateado |
| **Regalías y derechos de licencia** | Pago por usar una marca o patente, condicionado a la venta | Si se relacionan con la mercancía y son condición de venta |
| **Reversión** | Parte de las reventas que va al vendedor | Si se puede cuantificar |

## Comisión de compra o de venta
- **Comisión de venta:** la paga el comprador a un agente que actúa por cuenta del **vendedor**. Es incrementable.
- **Comisión de compra:** la paga el comprador a **su propio** agente para que lo represente en la compra. **No** es incrementable.
Lo que define cuál es cuál es **a quién representa** el agente, no cómo se llama el contrato.

## Bienes y servicios del comprador
Si diste al fabricante un molde, un diseño hecho fuera de México o materiales, su valor se reparte (prorratea) entre las unidades producidas y se suma. Esto es común cuando mandas a fabricar con tu marca.
> Si el pago está relacionado con la mercancía, beneficia al vendedor o es condición de la venta y no está en el precio, probablemente es incrementable.
@legal
Ley Aduanera, art. 65 (incrementables) y art. 66 (conceptos que no se suman, si están desglosados).
@ej
**Valor en aduana de Marisol con molde (cifras estimadas).**
1. Precio FOB: 36,000 USD.
2. Flete hasta Manzanillo: 2,500 USD; seguro: 115.50 USD.
3. Molde pagado por Marisol a un diseñador fuera de México: 4,000 USD, para producir 20,000 piezas en total; este pedido es de 2,000 → 4,000 × 2,000 / 20,000 = 400 USD.
4. Valor en aduana: 36,000 + 2,500 + 115.50 + 400 = 39,015.50 USD.
5. Ramiro: su comisionista en Texas lo representa a él al comprar → comisión de compra, no incrementable.
@prac
Haz una lista de **todos** los pagos relacionados con cada producto (al proveedor, a diseñadores, a agentes, por licencias) y revisa con tu agente cuáles son incrementables.
@err
- Olvidar moldes y diseños suministrados al fabricante.
- Sumar comisiones de compra que no son incrementables.
- Omitir regalías por uso de marca condicionadas a la venta.
@act
Calcula el valor en aduana: FOB 10,000 USD, flete 1,200 USD, seguro 50 USD, comisión a un agente del vendedor 300 USD, comisión a tu agente de compra 200 USD.
@sol
10,000 + 1,200 + 50 + 300 = 11,550 USD. La comisión de compra (200 USD) no se suma.
@quiz
? ¿Cuál de estos NO es incrementable?
- Flete hasta el lugar de entrada
* Comisión que pagas a tu propio agente de compras
- Regalías condicionadas a la venta
> Las comisiones de compra no se suman.
?n FOB 10,000 USD, flete 1,200, seguro 50 y comisión de venta 300. ¿Valor en aduana en USD? | 11550 | 0.1 | USD
> 10,000 + 1,200 + 50 + 300 = 11,550.
?v El valor de un molde que el comprador da al fabricante se prorratea y se suma al valor en aduana.
> Es un bien suministrado por el comprador.
? ¿Qué define si una comisión es de compra o de venta?
* A quién representa el agente
- El nombre del contrato
- La moneda de pago
> Si representa al comprador, es de compra.
?f El seguro nunca forma parte del valor en aduana.
> El seguro hasta el lugar de entrada es incrementable.
@res
- Incrementables: transporte, seguro, comisiones de venta, embalajes, bienes del comprador, regalías y reversiones.
- Las comisiones de compra no se suman.
- Moldes y diseños suministrados se prorratean.
- Revisa todos los pagos relacionados con la mercancía.
- Usa la calculadora C2 para practicar.
@glos incrementables; comisión de venta; comisión de compra; regalías; prorrateo
`);

C("7.4", `
@sit El proveedor de Ramiro vende «DAP Monterrey» y su factura incluye el flete hasta la bodega en Monterrey. Parte de ese flete corresponde a México, después de la frontera. ¿Se paga IGI sobre él?
@obj
- Identificar los conceptos que no forman parte del valor en aduana.
- Saber cuándo pueden restarse del precio.
- Pedir al proveedor el desglose adecuado.
@exp
## Lo que no se suma
Según la Ley Aduanera (art. 66), no forman parte del valor en aduana, **siempre que se distingan del precio pagado** (estén desglosados en la factura o documento):
| Concepto | Ejemplo |
|---|---|
| **Gastos posteriores a la importación** de construcción, instalación, armado, mantenimiento o asistencia técnica | Instalación de una maquinaria en tu planta |
| **Transporte, seguro y gastos conexos posteriores** al lugar de entrada | Flete de Nuevo Laredo a Monterrey |
| **Contribuciones y cuotas compensatorias** del país de importación | Impuestos mexicanos incluidos en un precio DDP |
| **Intereses** por financiamiento, en ciertas condiciones | Pagos a plazo con interés separado |

## La clave: el desglose
Si el concepto **no está desglosado**, la autoridad puede considerar que todo el precio es valor de la mercancía. Por eso, en compras **DAP**, **DPU** o **DDP**, pide que la factura separe:
- Precio de la mercancía.
- Flete y seguro **hasta el lugar de entrada**.
- Flete y seguro **después** del lugar de entrada.
- Impuestos mexicanos (en DDP).

## Ojo con DDP
En un precio DDP el vendedor dice incluir los impuestos de importación. Pero en México el importador del pedimento debe tener RFC y padrón; si tú apareces como importador, los impuestos se calculan sobre el valor en aduana, no sobre el precio DDP completo, siempre que estén desglosados. Si no lo están, podrías pagar impuestos sobre impuestos.
> Lo que ocurre después de cruzar la frontera no se grava como valor en aduana, siempre que esté separado en la factura.
@legal
Ley Aduanera, art. 66 (conceptos que no forman parte del valor en aduana, si se distinguen del precio).
@ej
**La factura DAP de Ramiro (cifras estimadas).**
1. Factura sin desglose: 9,000 USD «DAP Monterrey».
2. Ramiro pide desglose: mercancía 8,500 USD; flete Houston–Nuevo Laredo 300 USD; flete Nuevo Laredo–Monterrey 200 USD.
3. Valor en aduana: 8,500 + 300 = 8,800 USD. Los 200 USD posteriores al cruce no se suman.
4. Sin desglose, habría tenido que declarar 9,000 USD.
@prac
Incluye en tu orden de compra una cláusula: «La factura deberá desglosar el precio de la mercancía, el transporte y seguro hasta el lugar de entrada a México y los posteriores».
@err
- Aceptar facturas DAP o DDP sin desglose.
- Restar conceptos que no están documentados.
- Pensar que todo lo de la factura es valor en aduana.
@act
Con la factura desglosada de Ramiro, ¿cuánto sería el valor en aduana en pesos con tipo de cambio 18.50?
@sol
8,800 × 18.50 = $162,800.
@quiz
? ¿Qué se requiere para que un concepto posterior a la importación no forme parte del valor en aduana?
* Que esté desglosado del precio de la mercancía
- Que se pague en efectivo
- Que lo diga el transportista por teléfono
> Sin desglose puede considerarse parte del precio.
?n Mercancía 8,500 USD, flete hasta la frontera 300 USD y flete posterior 200 USD. ¿Valor en aduana en USD? | 8800 | 0.1 | USD
> 8,500 + 300 = 8,800.
?v La instalación de una máquina en México, si está desglosada, no forma parte del valor en aduana.
> Es un gasto posterior a la importación.
? En un precio DDP sin desglose, ¿qué riesgo hay?
- Ninguno
* Pagar impuestos sobre impuestos y sobre fletes posteriores
- Que no llegue la mercancía
> Pide el desglose.
?f Todo lo que dice la factura siempre es valor en aduana.
> Los conceptos desglosados posteriores a la entrada no se incluyen.
@res
- No se suman: gastos posteriores, transporte posterior, contribuciones mexicanas e intereses (con condiciones).
- Deben estar desglosados del precio.
- En DAP, DPU y DDP pide el desglose.
- Sin desglose, todo puede considerarse precio.
- Incluye la cláusula de desglose en tu orden de compra.
@glos decrementables; desglose; DDP
`);

C("7.5", `
@sit Sofía recibió unas cremas de regalo de un proveedor para que las pruebe y las venda si funcionan. No hubo venta, así que no hay precio. ¿Cómo se determina el valor en aduana?
@obj
- Identificar cuándo no puede usarse el valor de transacción.
- Explicar los métodos secundarios y su orden.
- Saber qué información se necesita en cada uno.
@exp
## Cuándo se usan
Los **métodos secundarios** se aplican cuando no hay valor de transacción válido: no hubo **venta** (regalos, consignación, préstamos), hay **vinculación** que influyó en el precio, hay **condiciones** no cuantificables, o la autoridad rechaza el valor declarado con fundamento.

## El orden
Se aplican **en orden**, uno tras otro (art. 71 de la Ley Aduanera):
| # | Método | Base |
|---|---|---|
| 1 | **Mercancías idénticas** | Valor de transacción de mercancías idénticas (mismo producto, mismo país, mismo productor de preferencia) importadas en el mismo momento o en uno cercano |
| 2 | **Mercancías similares** | Valor de transacción de mercancías similares (mismas funciones y componentes, intercambiables comercialmente) |
| 3 | **Precio unitario de venta** (deductivo) | Precio al que se vende en México la mercancía importada, menos utilidades, gastos, transportes e impuestos en México |
| 4 | **Valor reconstruido** | Costo de producción + utilidades y gastos generales + transporte y seguro hasta el lugar de entrada |
| 5 | **Último recurso** | Aplicación flexible de los métodos anteriores con criterios razonables (con prohibiciones: no se usan precios mínimos arbitrarios ni el valor en el mercado de origen, entre otros) |
A petición del importador puede invertirse el orden de los métodos 3 y 4.

## Qué información se necesita
- **Idénticas y similares:** pedimentos de importaciones comparables, ajustados por nivel comercial y cantidad.
- **Deductivo:** tus precios de venta en México y tus gastos.
- **Reconstruido:** costos del fabricante (difícil de obtener si no es tu empresa relacionada).

## En la práctica
Para un importador pequeño, los casos más comunes son las **muestras sin valor comercial** (que tienen reglas propias, lección 18.10) y las **mercancías gratuitas o en consignación**. Conversa con tu agente aduanal y documenta el método y la información usada.
> Si no hay venta o el precio no es confiable, el valor se busca con mercancías comparables o con la venta en México, en ese orden.
@legal
Ley Aduanera, arts. 71 (orden de los métodos), 72 (idénticas), 73 (similares), 74 y 75 (precio unitario de venta), 77 (valor reconstruido) y 78 (último recurso).
@ej
**Las cremas de regalo de Sofía (estimado).**
1. No hay venta: no se usa el valor de transacción.
2. Método de idénticas: Sofía tiene pedimentos de cremas idénticas del mismo proveedor importadas el mes anterior a 12 USD cada una.
3. Ajusta por cantidad y nivel comercial (similar).
4. Valor de 50 cremas: 50 × 12 = 600 USD, más flete y seguro hasta el lugar de entrada.
5. Declara el método y conserva el pedimento de referencia.
@prac
Si recibirás mercancía sin venta (consignación, regalos, préstamos), avísale antes a tu agente: requiere planear el método de valoración y, en su caso, el régimen.
@err
- Declarar valor cero a mercancía regalada.
- Saltarse el orden de los métodos.
- Usar precios de catálogo del país de origen como base.
@act
Ordena los métodos de valoración.
@sol
Valor de transacción (principal) → mercancías idénticas → mercancías similares → precio unitario de venta (o valor reconstruido, si el importador pide invertir) → valor reconstruido → último recurso.
@quiz
?o Ordena los métodos secundarios
~ Mercancías idénticas
~ Mercancías similares
~ Precio unitario de venta
~ Valor reconstruido
~ Último recurso
> A petición del importador puede invertirse el orden del 3 y el 4.
? ¿Cuándo se recurre a los métodos secundarios?
* Cuando no hay valor de transacción válido (por ejemplo, no hubo venta)
- Siempre
- Nunca
> Por ejemplo: regalos, consignación, vinculación con influencia.
?v El método de precio unitario de venta parte del precio de venta en México y resta utilidades, gastos e impuestos.
> Es el método deductivo.
? ¿Qué método se basa en costos de producción del fabricante?
- Idénticas
* Valor reconstruido
- Último recurso
> Suma costos, utilidades, gastos y transporte.
?f Una mercancía regalada se declara con valor cero.
> Se valora con métodos secundarios.
@res
- Los métodos secundarios aplican si no hay valor de transacción válido.
- Orden: idénticas, similares, deductivo, reconstruido y último recurso.
- El 3 y el 4 pueden invertirse a petición del importador.
- Cada método requiere información distinta.
- Las muestras y mercancías sin venta requieren planeación.
@glos métodos de valoración; mercancías idénticas; mercancías similares; valor reconstruido
`);

C("7.6", `
@sit Ramiro empieza a importar llantas y su agente le advierte: «Algunas mercancías tienen precios estimados; si declaras por debajo, tendrás que dejar una garantía». Ramiro no sabía qué era eso.
@obj
- Explicar qué son los precios estimados y para qué sirven.
- Describir la garantía que se exige cuando se declara por debajo.
- Relacionar los precios estimados con la lucha contra la subvaluación.
@exp
## Qué son
La autoridad publica **precios estimados** para ciertas mercancías sensibles a la subvaluación (históricamente, por ejemplo, algunos textiles, calzado, acero y otras). No son el valor en aduana: son una **referencia** de riesgo.

## Qué pasa si declaras por debajo
Si el valor declarado es **inferior** al precio estimado, el importador debe **garantizar** las contribuciones que se causarían por la diferencia entre el valor declarado y el precio estimado. La garantía puede hacerse mediante los instrumentos que permitan las reglas (por ejemplo, depósitos en cuentas aduaneras de garantía, fianzas u otros). Con la reforma de 2026 este mecanismo se refuerza.

## ¿Significa que no puedes importar más barato?
No. Si tu precio real es menor (por ejemplo, por volumen, temporada o liquidación), puedes declararlo, pero:
- Debes **garantizar** la diferencia.
- Debes poder **demostrar** que el precio es real: contratos, pagos, comparables.
- La autoridad puede revisar y, si demuestra subvaluación, determinar contribuciones y sanciones.

## Cómo saber si tu mercancía tiene precio estimado
Consulta con tu agente aduanal y en las publicaciones oficiales vigentes de precios estimados por fracción.
!! Las mercancías con precio estimado, sus montos y los medios de garantía cambian. Verifica la publicación vigente.
> Un precio muy por debajo del estimado es una alerta para la autoridad. Si tu precio es real, documéntalo y garantiza.
@legal
Ley Aduanera, arts. 84-A, 86-A (garantía por precios estimados) y relacionados, reformados en 2025. RGCE 2026 (cuentas aduaneras de garantía y publicación de precios estimados).
@ej
**Las llantas de Ramiro (estimado).**
1. Precio estimado publicado para su tipo de llanta: 40 USD por pieza (cifra ficticia).
2. Precio pagado: 34 USD por pieza, por una compra de liquidación.
3. Diferencia: 6 USD × 500 llantas = 3,000 USD.
4. Debe garantizar las contribuciones que corresponderían a esos 3,000 USD.
5. Conserva el contrato de liquidación y la transferencia para demostrar el precio real.
@prac
Antes de cerrar un precio «muy bueno» en mercancías sensibles, revisa si tienen precio estimado: la garantía inmoviliza dinero y aumenta la revisión.
@err
- Ignorar que la mercancía tiene precio estimado.
- Declarar por debajo sin garantizar.
- No tener pruebas del precio real.
@act
Calcula la diferencia que habría que garantizar: precio estimado 25 USD, precio declarado 20 USD, 1,000 piezas.
@sol
(25 − 20) × 1,000 = 5,000 USD de diferencia de valor; se garantizan las contribuciones correspondientes a esa diferencia.
@quiz
? ¿Qué son los precios estimados?
* Referencias de precio para mercancías sensibles a la subvaluación
- El valor en aduana obligatorio
- El precio de venta al público
> No sustituyen al valor en aduana.
?v Si declaras por debajo del precio estimado, debes garantizar las contribuciones de la diferencia.
> El mecanismo se reforzó con la reforma de 2026.
?n Precio estimado 25 USD, declarado 20 USD, 1,000 piezas. ¿Diferencia de valor en USD? | 5000 | 0 | USD
> (25 − 20) × 1,000 = 5,000.
? ¿Qué debes tener si tu precio real es menor al estimado?
- Nada
* Pruebas del precio real y la garantía
- Un permiso de COFEPRIS
> Contratos, pagos y comparables.
?f Los precios estimados prohíben importar a un precio menor.
> Se puede, garantizando y documentando.
@res
- Los precios estimados son referencias para mercancías sensibles.
- Declarar por debajo obliga a garantizar la diferencia de contribuciones.
- No prohíben precios menores, pero exigen pruebas.
- La reforma de 2026 refuerza el control.
- Consulta si tu fracción tiene precio estimado.
@glos precio estimado; cuenta aduanera de garantía; garantía
`);

C("7.7", `
@sit Sofía pagó a su proveedor de España en euros y a su proveedor de Corea en dólares. Su agente usa en el pedimento un tipo de cambio distinto al que le cobró su banco. ¿Por qué?
@obj
- Explicar qué tipo de cambio se usa para convertir el valor a pesos.
- Convertir monedas distintas del dólar.
- Distinguir el tipo de cambio fiscal del tipo de cambio bancario.
@exp
## El tipo de cambio del pedimento
Para convertir el valor de la mercancía a pesos no se usa el tipo de cambio de tu banco, sino el que señalan las leyes: el Código Fiscal remite al tipo de cambio que publica el **Banco de México** en el **DOF**, y la Ley Aduanera (art. 56) indica **qué fecha** determina las cuotas, bases, regulaciones y tipo de cambio aplicables (según el medio de transporte y el régimen, por ejemplo, la fecha de entrada de la mercancía o la de pago). Tu agente aduanal aplica el que corresponda.

## Otras monedas
Si la factura está en **euros, yenes, yuanes** u otra moneda, primero se convierte a **dólares** con la equivalencia que publica el Banco de México en el DOF y luego a pesos con el tipo de cambio aplicable.

## Tipo de cambio fiscal y bancario
| Concepto | Para qué |
|---|---|
| **Tipo de cambio del pedimento** | Calcular el valor en aduana y los impuestos |
| **Tipo de cambio de tu banco** | Lo que realmente te costaron los dólares o euros |
La diferencia entre ambos afecta tu **costo real** y tu contabilidad (diferencias cambiarias), pero no cambia el pedimento.

## Riesgo cambiario
Entre el día en que acuerdas el precio y el día en que pagas, el peso puede apreciarse o depreciarse. Un movimiento de 5 % en el tipo de cambio cambia tu costo en la misma proporción. La lección 21.6 explica cómo protegerte.
> Para el pedimento manda el tipo de cambio oficial de la fecha que fija la ley; para tu bolsillo, el que te cobró el banco.
@legal
Ley Aduanera, art. 56 (fecha que determina las cuotas y tipos de cambio aplicables). Código Fiscal de la Federación, art. 20 (tipo de cambio y equivalencias de monedas).
@verif tcEjemplo
@ej
**Las facturas de Sofía (cifras ficticias).**
1. Factura de España: 5,000 euros. Equivalencia publicada: 1 euro = 1.08 dólares → 5,400 USD.
2. Tipo de cambio aplicable (ejemplo): 18.50 → 5,400 × 18.50 = $99,900.
3. Su banco le cobró los euros a un tipo equivalente a $100,800: la diferencia de $900 es una diferencia cambiaria en su contabilidad, no en el pedimento.
@herr C7
@prac
Registra para cada importación el tipo de cambio del pedimento y el de tu pago real. Así entenderás tu costo verdadero.
@err
- Pedir al agente que use el tipo de cambio del banco.
- Convertir euros directamente a pesos sin pasar por la equivalencia oficial cuando así se requiere.
- Ignorar el riesgo cambiario al fijar precios de venta.
@act
Una factura de 2,000 euros, con equivalencia 1 euro = 1.10 dólares y tipo de cambio 18.50, ¿a cuántos pesos equivale para el pedimento?
@sol
2,000 × 1.10 = 2,200 USD; 2,200 × 18.50 = $40,700.
@quiz
? ¿Qué institución publica el tipo de cambio que se usa en el pedimento?
* El Banco de México, en el DOF
- Tu banco comercial
- El proveedor
> El tipo de cambio fiscal es oficial.
?n Factura de 2,000 euros, 1 euro = 1.10 dólares y tipo de cambio 18.50. ¿Cuántos pesos? | 40700 | 0.1 | MXN
> 2,000 × 1.10 × 18.50 = 40,700.
?v Una factura en euros se convierte primero a dólares y luego a pesos.
> Con las equivalencias oficiales.
? ¿Qué artículo de la Ley Aduanera indica qué fecha determina el tipo de cambio aplicable?
- Artículo 1
* Artículo 56
- Artículo 89
> Depende del medio de transporte y el régimen.
?f El tipo de cambio de tu banco es el que se usa en el pedimento.
> Se usa el oficial que fija la ley.
@res
- El tipo de cambio del pedimento es el oficial que publica el Banco de México en el DOF.
- El art. 56 fija qué fecha determina el tipo aplicable.
- Otras monedas se convierten primero a dólares.
- El tipo bancario afecta tu costo real, no el pedimento.
- El riesgo cambiario puede cambiar tu margen.
@glos tipo de cambio; equivalencia de monedas; diferencia cambiaria
`);

Q("M7", `
? ¿Qué se suma al precio FOB para llegar al valor en aduana?
* El flete y el seguro hasta el lugar de entrada a México
- El flete nacional hasta tu bodega
- El IVA
> Lo posterior a la entrada no se suma si está desglosado.
?v El valor en aduana es la base del IGI.
> También del DTA ad valorem y forma parte de la base del IVA.
? Si no hubo venta, ¿qué método se intenta primero?
- Valor reconstruido
* Mercancías idénticas
- Último recurso
> Se siguen los métodos en orden.
? Una comisión pagada a un agente que representa al vendedor es…
* Incrementable
- No incrementable
- Exenta
> Las comisiones de venta se suman.
?f Declarar por debajo del precio estimado está prohibido en todos los casos.
> Se permite garantizando la diferencia.
`);
