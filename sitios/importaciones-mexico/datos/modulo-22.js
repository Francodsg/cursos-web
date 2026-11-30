// Módulo 22. Costeo y precio de venta.
C("22.1", `
@sit Marisol tiene el pedimento, la cuenta de gastos del agente, la factura del flete y la del transportista. ¿Cómo junta todo para saber cuánto le costó cada licuadora «puesta en su bodega»?
@obj
- Definir el costo puesto en bodega.
- Reunir todos los componentes del costo de una importación.
- Distinguir costos recuperables (IVA acreditable) de costos reales.
@exp
## Qué es
El **costo puesto en bodega** es todo lo que cuesta que la mercancía llegue a tu almacén, lista para vender. Es la base para fijar precios y medir márgenes.

## Componentes
| Grupo | Conceptos |
|---|---|
| **Mercancía** | Precio al proveedor (convertido al tipo de cambio real que pagaste) |
| **Transporte internacional** | Flete, seguro, gastos de origen |
| **Contribuciones** | IGI, DTA, IEPS, cuotas compensatorias, prevalidación |
| **IVA de importación** | Se paga, pero es acreditable (no es costo real si lo acreditas) |
| **Gastos en México** | Honorarios del agente, maniobras, almacenaje, demoras, revisión previa, flete nacional |
| **Cumplimiento** | Certificaciones NOM, etiquetado, permisos, inspecciones (prorrateados) |
| **Financieros** | Comisiones bancarias, diferencia cambiaria, costo del dinero inmovilizado |
| **Mermas** | Piezas dañadas o defectuosas no recuperables |

## Costo contable y costo de gestión
- El **costo contable** (para tu contabilidad e impuestos) sigue reglas fiscales: incluye el precio, los impuestos no acreditables y los gastos de importación, entre otros (consulta a tu contador).
- El **costo de gestión** (para decidir precios) puede incluir costos financieros y prorrateos que tu contabilidad registra de otra forma.

## Fuente de los datos
Pedimento (contribuciones), cuenta de gastos del agente, facturas de flete, seguro, transporte, certificaciones y comprobantes bancarios.
> El costo puesto en bodega incluye todo lo necesario para tener la mercancía lista para vender, menos el IVA que recuperas.
@legal
Ley del IVA (acreditamiento) y Ley del ISR (deducción del costo de lo vendido). El pedimento es el comprobante de las contribuciones de importación.
@verif iva
@ej
**El costo de Marisol (caso 26.1, estimado).**
| Concepto | Monto |
|---|---|
| Mercancía (36,000 USD × 18.50) | $666,000 |
| Flete y seguro (2,615.50 USD × 18.50) | $48,386.75 |
| IGI, DTA y prevalidación | $148,942.44 |
| Honorarios, maniobras, flete nacional | $43,500 |
| **Costo real** | **$906,829.19** |
| **Por pieza (2,000)** | **$453.41** |
El IVA ($138,076.67) se pagó, pero se acredita.
@herr S1
@prac
Al cerrar cada importación, reúne todas las facturas y calcula el costo real; compáralo con tu estimación previa para mejorar tus próximos cálculos.
@err
- Tomar como costo solo el precio del proveedor.
- Incluir el IVA acreditable como costo.
- Olvidar certificaciones y mermas.
@act
Lista ocho componentes del costo puesto en bodega de tu producto.
@sol
Mercancía, flete, seguro, IGI, DTA, prevalidación, honorarios del agente y flete nacional (además, si aplican: maniobras, almacenaje, certificaciones, comisiones bancarias y mermas).
@quiz
? ¿Qué es el costo puesto en bodega?
* Todo lo que cuesta tener la mercancía en tu almacén lista para vender, menos el IVA que recuperas
- Solo el precio del proveedor
- El precio de venta
> Es la base del precio.
?v El IVA de importación acreditable no es costo real.
> Aunque se pague al importar.
? ¿Qué documento comprueba las contribuciones de importación?
* El pedimento
- La factura proforma
- La lista de empaque
> Con su certificación de pago.
? ¿Qué componente suele olvidarse?
* Certificaciones NOM y mermas prorrateadas
- El precio del proveedor
- El flete internacional
> Afectan el costo real.
?f El costo contable y el costo de gestión son siempre idénticos.
> Pueden diferir según las reglas y prorrateos.
@res
- El costo puesto en bodega suma mercancía, transporte, contribuciones, gastos, cumplimiento, financieros y mermas.
- El IVA acreditable no es costo real.
- Hay costo contable y costo de gestión.
- Las fuentes son pedimento, cuentas y facturas.
- Compara el costo real con el estimado.
@glos costo puesto en bodega; costo de gestión; costo contable
`);

C("22.2", `
@sit Sofía importó en un mismo contenedor envases, cremas y jabones. El flete y los gastos son uno solo. ¿Cómo repartirlos entre productos tan distintos?
@obj
- Prorratear costos comunes entre productos.
- Elegir la base de prorrateo adecuada (valor, peso, volumen, piezas).
- Calcular el costo por pieza de cada producto.
@exp
## Costos comunes y específicos
- **Específicos:** se asignan directo al producto (su IGI, su certificación NOM).
- **Comunes:** compartidos (flete, seguro, honorarios, maniobras, flete nacional). Se **prorratean**.

## Bases de prorrateo
| Base | Cuándo usarla |
|---|---|
| **Valor** | Seguro, honorarios ligados al valor, DTA ad valorem |
| **Peso** | Flete cuando el peso limita (carga pesada) |
| **Volumen** | Flete cuando el volumen limita (carga ligera y voluminosa) |
| **Piezas** | Cuando los productos son parecidos |
Puedes usar bases distintas para cada costo.

## Procedimiento
1. Separa costos específicos y comunes.
2. Para cada costo común, elige su base.
3. Calcula la proporción de cada producto en esa base.
4. Asigna el costo y súmalo a los específicos.
5. Divide entre las piezas de cada producto.

## Por qué importa
Un mal prorrateo distorsiona precios: un producto puede parecer rentable porque «carga» poco flete cuando en realidad ocupa medio contenedor.
> Reparte cada costo común con la base que mejor refleja qué lo causa.
@legal
El prorrateo es una técnica de costeo interno; en el pedimento, el valor en aduana y los incrementables se declaran por partida conforme a las reglas.
@ej
**El contenedor de Sofía (estimado).** Flete total $40,000, prorrateado por volumen:
| Producto | Volumen | Proporción | Flete asignado | Piezas | Flete por pieza |
|---|---|---|---|---|---|
| Envases | 12 m³ | 50 % | $20,000 | 10,000 | $2.00 |
| Cremas | 6 m³ | 25 % | $10,000 | 3,000 | $3.33 |
| Jabones | 6 m³ | 25 % | $10,000 | 5,000 | $2.00 |
@prac
Guarda en tu ficha de producto el volumen y el peso por pieza: facilita prorratear en cada importación.
@err
- Prorratear todo por piezas cuando los productos son muy distintos.
- Olvidar asignar costos específicos.
- Usar el valor para el flete de productos voluminosos y baratos.
@act
Flete de $30,000 entre dos productos: A ocupa 20 m³ y B 10 m³. ¿Cuánto flete corresponde a cada uno?
@sol
A: 20/30 × $30,000 = $20,000. B: 10/30 × $30,000 = $10,000.
@quiz
? ¿Qué base conviene para prorratear el flete de carga voluminosa y ligera?
* El volumen
- El valor
- El color
> El volumen limita el espacio.
?n Flete $30,000; A ocupa 20 m³ y B 10 m³. ¿Cuánto flete corresponde a A? | 20000 | 0.5 | MXN
> 20/30 del total.
?v El seguro suele prorratearse por valor.
> Porque depende del valor asegurado.
? ¿Qué es un costo específico?
* Uno que se asigna directo a un producto, como su certificación NOM
- Uno compartido por todos
- Un costo inventado
> No requiere prorrateo.
?f Prorratear todo por piezas siempre da resultados correctos.
> Distorsiona si los productos son distintos.
@res
- Separa costos específicos y comunes.
- Prorratea los comunes por valor, peso, volumen o piezas.
- Usa la base que refleja qué causa el costo.
- Un mal prorrateo distorsiona precios.
- Guarda peso y volumen por pieza.
@glos prorrateo; costo común; costo específico; base de prorrateo
`);

C("22.3", `
@sit Ramiro calcula su precio así: «Costo $82, le pongo 30 % y vendo a $106.60». Su contador le dice que así no gana 30 %. ¿Qué está mal?
@obj
- Distinguir margen sobre el precio y sobreprecio sobre el costo.
- Calcular precios de venta con y sin IVA.
- Incluir comisiones del canal y descuentos.
@exp
## Margen y sobreprecio
- **Sobreprecio** (sobre el costo): precio = costo × (1 + %). Con 30 %: $82 × 1.30 = $106.60.
- **Margen** (sobre el precio): precio = costo / (1 − %). Con 30 %: $82 / 0.70 = $117.14.
Con un precio de $106.60, el margen real es (106.60 − 82) / 106.60 = **23 %**, no 30 %.

## El IVA
El precio que calculas así es **sin IVA**. Al cliente le cobras el IVA (16 %) adicional, que no es tuyo: lo declaras y lo pagas (restando el IVA acreditable).
- Precio con IVA = precio sin IVA × 1.16.
- Si partes de un precio de mercado con IVA, divide entre 1.16 para comparar con tu costo.

## Comisiones y descuentos
Si vendes por un canal que cobra comisión (distribuidor, plataforma), o das descuentos, calcula el margen sobre el **ingreso neto**:
- Ingreso neto = precio sin IVA × (1 − comisión).

## Margen mínimo
Un margen bajo no aguanta imprevistos (tipo de cambio, flete, merma). Como guía, muchos importadores buscan márgenes brutos de 30 % a 50 % según el producto y el canal.
> Si quieres ganar 30 % del precio, divide el costo entre 0.70; no lo multipliques por 1.30.
@legal
Ley del IVA (traslado del impuesto al cliente). Ley Federal de Protección al Consumidor (precios con impuestos incluidos al público).
@verif iva
@herr C8
@ej
**Los precios de Ramiro.**
1. Costo: $82. Margen deseado: 30 % sobre el precio.
2. Precio sin IVA: 82 / 0.70 = $117.14.
3. Precio con IVA: $135.89.
4. Si vende por un distribuidor con 10 % de comisión: ingreso neto $105.43 → margen 22 %. Para mantener 30 % con comisión: 82 / (0.70 × 0.90) = $130.16 sin IVA.
@prac
Usa siempre la fórmula de margen sobre el precio y calcula por separado cada canal de venta.
@err
- Confundir sobreprecio con margen.
- Comparar tu costo sin IVA con precios de mercado con IVA.
- Olvidar la comisión del canal.
@act
Costo $200; margen deseado 40 % sobre el precio. Calcula el precio sin IVA y con IVA.
@sol
Sin IVA: 200 / 0.60 = $333.33. Con IVA: $386.67.
@quiz
?n Costo $200 y margen deseado de 40 % sobre el precio. ¿Precio sin IVA? | 333.33 | 0.5 | MXN
> 200 / 0.60.
?n Costo $82 y precio $106.60. ¿Margen real sobre el precio (%)? | 23.08 | 1 | %
> (106.60 − 82) / 106.60.
?v El precio calculado con el margen es sin IVA; el IVA se cobra adicional.
> Y se declara.
? ¿Cómo se convierte un precio de mercado con IVA a sin IVA?
* Dividiéndolo entre 1.16
- Multiplicándolo por 1.16
- Restándole 16 pesos
> Con la tasa general.
?f Multiplicar el costo por 1.30 da un margen de 30 % sobre el precio.
> Da un sobreprecio de 30 % sobre el costo.
@res
- Sobreprecio: costo × (1 + %). Margen: costo / (1 − %).
- El precio con margen es sin IVA.
- Considera comisiones y descuentos.
- Compara siempre en la misma base (con o sin IVA).
- Busca márgenes que aguanten imprevistos.
@glos margen; sobreprecio; ingreso neto
`);

C("22.4", `
@sit Marisol tiene utilidad en papel, pero se quedó sin dinero para pagar el IVA del segundo contenedor. Su contador le dice: «Tu problema no es la rentabilidad, es el flujo de efectivo».
@obj
- Construir el flujo de efectivo de una importación.
- Identificar el momento de cada pago y de cada cobro.
- Calcular cuánto capital necesitas.
@exp
## La secuencia de pagos y cobros
| Momento | Salida o entrada |
|---|---|
| Día 0 | Anticipo al proveedor (por ejemplo, 30 %) |
| Días 0 a 30 | Certificaciones, muestras, inspección |
| Día 35 | Saldo al proveedor (70 %) |
| Día 40 | Flete (si es FOB y pagas en origen o destino) |
| Día 70 | Contribuciones del pedimento (incluido el IVA), honorarios, maniobras |
| Día 72 | Flete nacional |
| Días 75 a 150 | **Cobros** por ventas (a crédito o contado) |
| Mes siguiente al pedimento | **Recuperas** el IVA acreditable en tu declaración (contra el IVA de tus ventas) |

## El capital necesario
El punto de **mayor necesidad** de dinero suele estar entre el pago de contribuciones y los primeros cobros. Suma todas las salidas hasta ese momento: ese es tu **capital de trabajo** mínimo para la operación.

## El IVA y el flujo
El IVA de importación se paga en el pedimento; lo recuperas al acreditarlo contra el IVA que cobras al vender. Si vendes lento, puedes tener **saldo a favor** varios meses.

## Cómo mejorar el flujo
- Negociar **menor anticipo** o **saldo a plazo**.
- **Depósito fiscal** para pagar impuestos al vender (lección 13.5).
- Vender con **anticipos** de tus clientes.
- **Financiamiento** (lección 22.7).
- Importar en **lotes** más pequeños.
> Puedes ser rentable y quedarte sin dinero: planea el flujo de efectivo de cada importación.
@legal
Ley del IVA (acreditamiento y saldos a favor). Código Fiscal de la Federación (devolución y compensación de saldos a favor, según reglas).
@verif iva
@ej
**El flujo de Marisol (caso 26.1, estimado).**
1. Día 0: anticipo 10,800 USD ≈ $199,800.
2. Día 35: saldo 25,200 USD ≈ $466,200.
3. Día 40: flete y seguro ≈ $48,387.
4. Día 70: contribuciones $287,019 + gastos $15,500.
5. Día 72: flete nacional $28,000.
6. Salidas acumuladas antes de vender: ≈ $1,044,906.
7. Cobros: 40 % en el mes 3, 40 % en el mes 4, 20 % en el mes 5.
Necesita capital de trabajo de alrededor de $1.05 millones para esta operación.
@prac
Haz una tabla semanal de salidas y entradas de cada importación y revisa que tu cuenta nunca quede en negativo.
@err
- Fijarse solo en la utilidad.
- Olvidar el IVA en el flujo.
- Comprar el segundo contenedor antes de cobrar el primero.
@act
Si el anticipo es 30 % de 20,000 USD y el tipo de cambio 18.50, ¿cuánto pagas el día 0?
@sol
6,000 USD × 18.50 = $111,000.
@quiz
? ¿Dónde suele estar el punto de mayor necesidad de dinero en una importación?
* Entre el pago de contribuciones y los primeros cobros
- Antes de buscar proveedor
- Después de cobrar todo
> Ahí se acumulan las salidas.
?n Anticipo de 30 % sobre 20,000 USD con tipo de cambio 18.50. ¿Cuánto pagas? | 111000 | 0.5 | MXN
> 6,000 × 18.50.
?v Puedes tener utilidad y quedarte sin efectivo.
> Rentabilidad y flujo son distintos.
? ¿Qué régimen ayuda a pagar impuestos conforme vendes?
* El depósito fiscal
- La franquicia
- El tránsito
> Ver lección 13.5.
?f El IVA de importación nunca afecta el flujo de efectivo.
> Se paga antes de recuperarse.
@res
- Una importación tiene salidas escalonadas y cobros posteriores.
- El capital de trabajo cubre el pico de necesidad.
- El IVA se paga antes de recuperarse.
- Mejora el flujo con mejores pagos, depósito fiscal, anticipos o financiamiento.
- Planea semana a semana.
@glos flujo de efectivo; capital de trabajo; saldo a favor
`);

C("22.5", `
@sit Marisol duda entre tres opciones para el mismo producto: China por barco, Vietnam por barco (CPTPP) o un distribuidor de Texas por camión. Quiere compararlas con números.
@obj
- Construir escenarios comparables en el simulador.
- Comparar costos, tiempos y riesgos.
- Elegir con criterios cuantitativos y cualitativos.
@exp
## Cómo comparar
1. Usa la **misma cantidad** y el **mismo producto** (o equivalente).
2. Calcula el **costo puesto en bodega por pieza** de cada escenario en el simulador S1.
3. Agrega **costos no incluidos**: certificaciones, inspecciones, costo financiero por tiempo.
4. Compara **tiempos** (del pedido a la bodega).
5. Evalúa **riesgos**: proveedor, cambios de aranceles, logística, calidad.

## Tabla de decisión
| Criterio | Peso | Escenario A | Escenario B | Escenario C |
|---|---|---|---|---|
| Costo por pieza | 40 % | | | |
| Tiempo | 20 % | | | |
| Riesgo del proveedor | 20 % | | | |
| Riesgo arancelario y regulatorio | 20 % | | | |
Califica de 1 a 5 y pondera.

## Ojo con
- El escenario más barato puede ser el más **lento** o el más **riesgoso**.
- Los **aranceles** pueden cambiar por decreto; los tratados dan más estabilidad.
- Un proveedor cercano permite **pedidos más pequeños** y menos inventario.
> Compara escenarios completos: costo, tiempo y riesgo, no solo el precio del proveedor.
@legal
Los aranceles de cada escenario dependen de la LIGIE (incluido el decreto de 2026) y de los tratados aplicables con prueba de origen.
@verif aranceles2026
@herr S1
@ej
**La comparación de Marisol (estimada).**
| Escenario | Costo por pieza | Tiempo | Comentario |
|---|---|---|---|
| China, barco, arancel 35 % (supuesto) | $507 | 80 días | Riesgo arancelario alto |
| Vietnam, barco, CPTPP 0 % (supuesto) | $410 | 85 días | Proveedor nuevo: verificar origen |
| Texas, camión, producto de Asia (no originario) | $560 | 5 días | Rapidez, pedidos pequeños |
Decide: Vietnam para el volumen principal y Texas para reposiciones urgentes.
@prac
Guarda los tres escenarios en el simulador (hasta 3) y compáralos lado a lado.
@err
- Comparar escenarios con cantidades distintas.
- Ignorar el tiempo y el riesgo.
- Suponer que el arancel actual será permanente.
@act
Crea en el simulador dos escenarios de tu producto (dos orígenes) y compáralos con la tabla de decisión.
@sol
Depende del producto. La conclusión debe ponderar costo, tiempo y riesgos, no solo el costo por pieza.
@quiz
? ¿Qué debe ser igual al comparar escenarios?
* La cantidad y el producto
- El país de origen
- El Incoterm
> Para que sean comparables.
?v El escenario más barato puede ser el más lento o riesgoso.
> Por eso se ponderan criterios.
? ¿Qué ventaja tiene un proveedor cercano, como en Texas?
* Pedidos más pequeños y menos inventario
- Siempre el menor precio
- No paga IVA
> Por la rapidez.
? ¿Cuántos escenarios guarda el simulador S1?
* Hasta 3
- 1
- 100
> Para compararlos lado a lado.
?f El arancel vigente nunca cambia, así que basta con calcular una vez.
> Puede cambiar por decreto.
@res
- Compara escenarios con la misma cantidad y producto.
- Incluye costos no visibles y tiempos.
- Pondera costo, tiempo y riesgos.
- Los tratados dan estabilidad arancelaria.
- Usa el simulador para guardar escenarios.
@glos escenario; tabla de decisión; riesgo arancelario
`);

C("22.6", `
@sit Ramiro quiere saber qué pasaría con su margen si el dólar sube 10 %, si el flete se duplica o si sus filtros dejaran de ser originarios del T-MEC.
@obj
- Hacer análisis de sensibilidad del costo y el margen.
- Identificar las variables que más afectan a tu negocio.
- Preparar planes de respuesta.
@exp
## Qué es
El **análisis de sensibilidad** mide cuánto cambia tu costo o margen si cambia **una variable** a la vez, manteniendo las demás iguales. Así identificas tus **riesgos principales**.

## Variables típicas
| Variable | Rango de prueba sugerido |
|---|---|
| Tipo de cambio | ± 10 % |
| Precio del proveedor | ± 10 % |
| Flete internacional | − 30 % a + 100 % |
| Arancel | De la tasa actual a la máxima posible |
| Merma | 0 % a 5 % |
| Precio de venta | − 10 % |

## Cómo hacerlo
1. Parte de tu escenario base en el simulador.
2. Cambia una variable y anota el nuevo costo por pieza y el margen.
3. Repite con cada variable.
4. Ordena las variables por impacto: las primeras son tus riesgos principales.

## Planes de respuesta
- Si el **tipo de cambio** es crítico: cobertura o compra anticipada de dólares.
- Si el **flete** es crítico: contratos con vigencia, consolidación, proveedores cercanos.
- Si el **arancel** es crítico: proveedores de países con tratado y prueba de origen.
- Si el **precio de venta** es crítico: diferenciación, canales con mejor margen.
> Conoce qué variable te puede quitar el margen y prepara la respuesta antes de que ocurra.
@legal
Los aranceles y su posible cambio dependen de decretos (art. 131 constitucional) y de los tratados vigentes.
@verif aranceles2026 tcEjemplo
@ej
**La sensibilidad de Ramiro (estimada; costo base $82, precio neto $117).**
| Cambio | Nuevo costo | Margen |
|---|---|---|
| Base | $82.00 | 30 % |
| Tipo de cambio + 10 % | $89.50 | 23.5 % |
| Flete × 2 | $85.20 | 27.2 % |
| Pierde T-MEC (arancel 15 % supuesto) | $93.80 | 19.8 % |
| Merma 5 % | $86.10 | 26.4 % |
Riesgo principal: perder la preferencia T-MEC; luego el tipo de cambio. Ramiro cuida la certificación de origen y compra dólares al cerrar cada pedido.
@herr S1
@prac
Repite el análisis de sensibilidad cada trimestre o cuando haya cambios importantes en el tipo de cambio, fletes o aranceles.
@err
- Cambiar varias variables a la vez y no saber cuál influye.
- Analizar solo el precio del proveedor.
- No preparar planes de respuesta.
@act
Con el simulador, sube 10 % el tipo de cambio de tu escenario base y anota cuánto cambia tu costo por pieza.
@sol
Depende del producto. Como regla, el costo sube algo menos de 10 % (porque no todos los gastos están en dólares), pero si la mayor parte del costo es mercancía e impuestos en dólares, el aumento se acerca al 10 %.
@quiz
? ¿Qué es el análisis de sensibilidad?
* Medir cuánto cambia el costo o margen al cambiar una variable a la vez
- Un tipo de contenedor
- Un trámite aduanero
> Identifica riesgos principales.
?v Conviene cambiar una sola variable a la vez.
> Para saber cuál influye.
? Si el arancel es tu riesgo principal, ¿qué respuesta conviene?
* Proveedores de países con tratado y prueba de origen
- Ignorarlo
- Subvaluar
> Opción legal.
? ¿Cada cuánto conviene repetir el análisis?
* Cada trimestre o ante cambios importantes
- Nunca
- Cada diez años
> Las condiciones cambian.
?f Si el tipo de cambio sube 10 %, tu costo por pieza siempre sube exactamente 10 %.
> Depende de cuánto del costo está en moneda extranjera.
@res
- El análisis de sensibilidad cambia una variable a la vez.
- Prueba tipo de cambio, precio, flete, arancel, merma y precio de venta.
- Ordena variables por impacto.
- Prepara respuestas para los riesgos principales.
- Repítelo periódicamente.
@glos análisis de sensibilidad; riesgo principal
`);

C("22.7", `
@sit Sofía tiene pedidos de clientes por el doble de lo que puede pagar. Necesita financiar su siguiente importación. ¿Qué opciones existen?
@obj
- Conocer las fuentes de financiamiento para importaciones.
- Comparar su costo y requisitos.
- Evitar financiamientos riesgosos.
@exp
## Opciones
| Fuente | Cómo funciona | Comentario |
|---|---|---|
| **Crédito del proveedor** | Pagas parte después de recibir | El más barato si existe; requiere historial |
| **Anticipos de clientes** | Tus clientes pagan una parte al pedir | Valida la demanda y financia |
| **Crédito bancario** | Líneas de crédito o créditos simples | Requiere historial, garantías y estados financieros |
| **Créditos para comercio exterior** | Productos de la banca comercial y de desarrollo para importaciones y cartas de crédito | Pregunta a tu banco por programas vigentes |
| **Factoraje** | Vendes tus cuentas por cobrar con descuento | Libera efectivo de ventas a crédito |
| **Depósito fiscal** | Difiere el pago de impuestos | Reduce la necesidad de capital (lección 13.5) |
| **Socios o inversionistas** | Capital a cambio de participación | Sin intereses, pero compartes utilidades |
| **Tarjetas de crédito** | Rápidas | Muy caras; solo para montos pequeños y plazos cortos |

## Cómo comparar
- **Costo total anual** (tasa más comisiones).
- **Plazo**: que coincida con tu ciclo de cobro.
- **Garantías** y requisitos.
- **Riesgo**: ¿qué pasa si te retrasas?

## Cuidado
- No financies con deuda cara un producto con margen bajo.
- Desconfía de «financiamientos» informales o de personas que piden tu e.firma o tu padrón como garantía.
> El mejor financiamiento es el que se paga con las ventas de la misma importación, a un costo menor que tu margen.
@legal
Los créditos se rigen por la legislación financiera y los contratos respectivos. Nunca entregues tu e.firma ni permitas el uso de tu padrón por terceros (lección 25.5).
@ej
**La decisión de Sofía (estimada).**
1. Negocia con el proveedor 60 días para el 30 % del pedido (crédito del proveedor).
2. Pide 30 % de anticipo a sus clientes mayoristas.
3. Usa una línea de crédito bancaria por el resto, con un costo anual menor a su margen.
4. Calcula que el crédito se paga con los cobros de los meses 3 y 4.
@prac
Antes de pedir un crédito, haz el flujo de efectivo de la operación y verifica que puedas pagarlo con las ventas de esa misma importación.
@err
- Financiar con tarjetas de crédito montos grandes.
- Pedir préstamos a plazos más cortos que tu ciclo de cobro.
- Entregar tu e.firma o padrón como garantía informal.
@act
Ordena de menor a mayor costo típico: tarjeta de crédito, crédito del proveedor, crédito bancario.
@sol
Crédito del proveedor (si no tiene costo explícito) → crédito bancario → tarjeta de crédito.
@quiz
? ¿Qué financiamiento suele ser el más barato si existe?
* El crédito del proveedor
- La tarjeta de crédito
- El préstamo informal
> Requiere historial.
?v Los anticipos de clientes financian la importación y validan la demanda.
> Son una buena fuente.
? ¿Qué hace el factoraje?
* Convierte tus cuentas por cobrar en efectivo con descuento
- Elimina el IVA
- Sustituye el pedimento
> Libera efectivo.
? ¿Qué no debes entregar nunca como garantía informal?
* Tu e.firma o tu padrón
- Un pagaré formal
- Un contrato de crédito
> Es muy riesgoso.
?f Conviene financiar un producto de margen bajo con deuda muy cara.
> El costo puede superar el margen.
@res
- Fuentes: proveedor, clientes, banco, comercio exterior, factoraje, depósito fiscal, socios, tarjetas.
- Compara costo, plazo, garantías y riesgo.
- El plazo debe coincidir con tu ciclo de cobro.
- No financies caro un margen bajo.
- Nunca entregues tu e.firma ni tu padrón.
@glos financiamiento; factoraje; crédito del proveedor
`);

C("22.8", `
@sit Para cerrar el módulo, Marisol hace un taller completo con el simulador: costo, precio, escenarios y sensibilidad para su nuevo producto.
@obj
- Integrar costeo, precio, escenarios y sensibilidad en un solo ejercicio.
- Usar el simulador S1 y las calculadoras de apoyo.
- Tomar una decisión documentada.
@exp
## El taller en siete pasos
1. **Datos del producto:** fracción, arancel, regulaciones (SNICE), peso y volumen por pieza.
2. **Cotizaciones:** precio del proveedor (Incoterm), flete, seguro, agente aduanal, maniobras, flete nacional.
3. **Escenario base** en el simulador S1: obtén el costo por pieza.
4. **Costos adicionales:** certificaciones, etiquetado, inspecciones, mermas, comisiones bancarias.
5. **Precio de venta:** con la calculadora C8, verifica el margen frente al precio de mercado y la comisión del canal.
6. **Escenarios y sensibilidad:** guarda base, pesimista y alternativo (otro origen); cambia una variable a la vez.
7. **Decisión:** compra, renegocia o descarta, con la justificación escrita.

## Herramientas
| Herramienta | Uso |
|---|---|
| S1 | Costo completo y escenarios |
| C2 | Valor en aduana |
| C5 | Volumen y contenedor |
| C8 | Margen y precio |
| C9 | Punto de equilibrio del pedido |
| C11 | Almacenaje y demoras |
| C13 | Paquetería contra formal |
| C14 | Tiempo total |

## La decisión documentada
Escribe en una página: escenario elegido, costo por pieza, precio, margen, riesgos principales y plan de respuesta. Guárdala con el expediente del pedido y compárala con el resultado real.
> Decidir con un taller documentado convierte cada importación en aprendizaje medible.
@legal
Las tasas del simulador deben corresponder a las vigentes (IGI de tu fracción, DTA, IVA, prevalidación, tipo de cambio).
@verif iva dtaMillar prevalidacion tcEjemplo
@herr S1
@ej
**El taller de Marisol (estimado).**
1. Organizador de bambú, sin NOM de seguridad, etiquetado general.
2. Base (Vietnam, CPTPP): costo $96 por pieza.
3. Precio de mercado $199 con IVA; canal en línea con 15 % de comisión → ingreso neto $145.82 → margen 34 %.
4. Pesimista (tipo de cambio +8 %, flete × 1.5): costo $106 → margen 27 %.
5. Punto de equilibrio del pedido: 420 piezas de 1,500.
6. Decisión: comprar 1,500 piezas; riesgo principal: flete; plan: contrato de flete con vigencia.
@prac
Haz este taller para cada producto nuevo y guarda la hoja de decisión en el expediente.
@err
- Decidir sin escenario pesimista.
- No documentar la decisión.
- No comparar después con el resultado real.
@act
Haz el taller completo con un producto de tu interés y escribe la decisión en una página.
@sol
La respuesta es personal. Debe incluir costo por pieza, precio, margen, escenarios, riesgos principales, plan de respuesta y decisión.
@quiz
? ¿Qué herramienta calcula el costo completo y guarda escenarios?
* El simulador S1
- La calculadora C5
- El diagrama D3
> Hasta 3 escenarios.
? ¿Qué calculadora verifica margen y precio frente al mercado?
- C5
* C8
- C14
> Incluye comisión del canal.
?v La decisión documentada se compara después con el resultado real.
> Así se aprende.
?o Ordena el taller
~ Datos del producto y fracción
~ Cotizaciones
~ Escenario base en el simulador
~ Precio, escenarios y sensibilidad
~ Decisión documentada
> Siete pasos resumidos en cinco.
?f Basta con el escenario base para decidir.
> Hay que probar el pesimista.
@res
- El taller integra datos, cotizaciones, costo, precio, escenarios y sensibilidad.
- Usa S1 y las calculadoras C2, C5, C8, C9, C11, C13 y C14.
- Documenta la decisión en una página.
- Compara después con el resultado real.
- Repite el taller con cada producto nuevo.
@glos taller de costeo; decisión documentada
`);

Q("M22", `
? Si quieres un margen de 30 % sobre el precio, el precio es…
* Costo / 0.70
- Costo × 1.30
- Costo + 30 pesos
> La segunda es sobreprecio.
?v El IVA de importación acreditable no forma parte del costo real.
> Se paga y se recupera.
? ¿Qué base conviene para prorratear el seguro?
* El valor
- El color
- El volumen siempre
> Depende del valor asegurado.
? ¿Qué es el capital de trabajo de una importación?
* El dinero necesario para cubrir las salidas hasta los primeros cobros
- El arancel
- El precio de venta
> Planea el flujo.
?f Un análisis de sensibilidad cambia todas las variables al mismo tiempo.
> Se cambia una a la vez.
`);
