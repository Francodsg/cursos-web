// Módulo 8. Impuestos y costos.
C("8.1", `
@sit Marisol calculó: «18 dólares por licuadora, por 18.50 pesos, son $333; las vendo a $780». Su contador le dice: «Te faltan como diez conceptos». Esta lección los reúne todos.
@obj
- Enumerar todos los pagos de una importación, separados por tipo.
- Distinguir contribuciones, costos logísticos y servicios.
- Reconocer qué pagos son recuperables (como el IVA acreditable).
@exp
## Tres grandes grupos
| Grupo | Conceptos | A quién se paga |
|---|---|---|
| **Mercancía** | Precio al proveedor | Proveedor |
| **Contribuciones del pedimento** | IGI, DTA, IVA, IEPS (si aplica), cuotas compensatorias (si aplican), prevalidación | Gobierno (por medio del banco) |
| **Logística y servicios** | Flete internacional, seguro, gastos de origen y destino, maniobras, almacenaje, demoras, revisión previa, honorarios del agente aduanal, flete nacional, certificaciones NOM, inspección en origen, comisiones bancarias | Navieras, terminales, agente, transportistas, laboratorios |

## Costo real y dinero que sale
- **Dinero que sale de tu bolsillo:** todo lo anterior.
- **Costo real:** lo anterior **menos el IVA acreditable** (si eres contribuyente con actividades gravadas, recuperas el IVA restándolo del IVA de tus ventas).
Esta diferencia es importante para tu flujo de efectivo: el IVA hay que pagarlo hoy y se recupera en tus declaraciones posteriores.

## Orden de cálculo (resumen)
1. **Valor en aduana** = mercancía + incrementables (flete y seguro hasta la entrada, etc.) × tipo de cambio.
2. **IGI** = valor en aduana × tasa (o cuota específica).
3. **DTA** = valor en aduana × 8 al millar (o cuota fija, según el caso).
4. **Cuota compensatoria** (si aplica).
5. **IEPS** (si aplica) = (valor en aduana + IGI) × tasa, o cuota.
6. **IVA** = (valor en aduana + IGI + DTA + cuota compensatoria + IEPS) × 16 %.
7. **Prevalidación** (cantidad fija por pedimento).
8. **Gastos** logísticos y de servicio.

## Lo que suele olvidarse
- Gastos de destino de la naviera y maniobras de la terminal.
- Almacenaje y demoras por retrasos.
- Certificación NOM y etiquetado.
- Comisiones bancarias y diferencia cambiaria.
- Mermas, mercancía dañada y devoluciones.
> El precio del proveedor es solo el punto de partida. El costo real puede ser 30 %, 50 % o más alto, según el arancel y la logística.
@legal
Ley Aduanera, art. 51 (contribuciones al comercio exterior). LIGIE (IGI), Ley Federal de Derechos, art. 49 (DTA), Ley del IVA, arts. 24 a 28, y Ley del IEPS, art. 14. RGCE, regla 1.8.3 (prevalidación).
@verif iva dtaMillar prevalidacion
@diag D11
@ej
**Los «diez conceptos» de Marisol (caso 26.1, estimado).**
1. Mercancía: 36,000 USD.
2. Flete marítimo: 2,500 USD. 3. Seguro: 115.50 USD.
4. IGI (20 % ficticio): $142,877.35. 5. DTA: $5,715.09. 6. IVA: $138,076.67. 7. Prevalidación: $350.
8. Honorarios del agente: $6,500. 9. Maniobras y gastos de terminal: $9,000. 10. Flete Manzanillo–Guadalajara: $28,000.
Costo real por licuadora (sin IVA acreditable): alrededor de $453; ya no son $333.
@herr S1
@prac
Antes de cotizar con un cliente, corre tu producto en el simulador S1 con cifras conservadoras (flete alto, tipo de cambio alto).
@err
- Calcular solo con el precio del proveedor y el tipo de cambio.
- Olvidar los gastos de destino y el flete nacional.
- Tratar el IVA como costo perdido (o, al revés, olvidar que hay que pagarlo antes de recuperarlo).
@act
Escribe los 8 pasos del orden de cálculo sin ver la lección.
@sol
Valor en aduana → IGI → DTA → cuota compensatoria → IEPS → IVA → prevalidación → gastos.
@quiz
?o Ordena el cálculo de las contribuciones
~ Valor en aduana
~ IGI
~ DTA
~ IVA
~ Prevalidación
> El IVA se calcula sobre el valor en aduana más IGI, DTA y demás contribuciones.
? ¿Qué es el costo real de una importación para un contribuyente con actividades gravadas?
* El dinero que sale menos el IVA acreditable
- Solo el precio del proveedor
- El precio de venta
> El IVA se recupera en las declaraciones.
?v Los gastos de destino y el flete nacional forman parte del costo de importar.
> Aunque no formen parte del valor en aduana.
? ¿A quién se pagan las contribuciones del pedimento?
- Al proveedor
* Al gobierno, por medio del banco
- A la naviera
> Se pagan con el pedimento.
?f El costo de importar es siempre igual al precio del proveedor por el tipo de cambio.
> Faltan contribuciones y gastos.
@res
- Hay tres grupos: mercancía, contribuciones y logística y servicios.
- El costo real descuenta el IVA acreditable, pero el IVA se paga antes.
- El orden de cálculo va del valor en aduana a los gastos.
- Se suelen olvidar gastos de destino, almacenaje, NOM y comisiones.
- Usa el simulador S1 antes de cotizar.
@glos costo real; IVA acreditable; contribuciones
`);

C("8.2", `
@sit Ramiro revisa la tarifa de unos guantes de piel y ve «IGI: 20 %». Para una mercancía de cuero ve «$1.50 por kg + 10 %». ¿Qué significan esas formas distintas de arancel?
@obj
- Explicar qué es el impuesto general de importación (IGI).
- Distinguir aranceles ad valorem, específicos y mixtos.
- Calcular el IGI en cada caso y conocer las fuentes de reducción (tratados, programas).
@exp
## Qué es
El **impuesto general de importación (IGI)**, o arancel, es el impuesto que se causa por introducir mercancía extranjera. Se establece en la tarifa (TIGIE) por fracción.

## Tipos de arancel
| Tipo | Cómo se calcula | Ejemplo |
|---|---|---|
| **Ad valorem** | Porcentaje sobre el valor en aduana | 20 % × $100,000 = $20,000 |
| **Específico** | Cantidad por unidad de medida | $1.50 por kg × 2,000 kg = $3,000 |
| **Mixto** | Combinación de ambos | $1.50 por kg + 10 % |
La gran mayoría de las fracciones tiene arancel ad valorem.

## Exento, preferencial y general
- **Exento (Ex.):** la fracción no paga IGI.
- **General:** el que aplica si no se pide una preferencia.
- **Preferencial:** el que aplica por un **tratado** (con prueba de origen válida), un **programa** (PROSEC, Regla Octava) o un **cupo**.

## Base y momento
La base del IGI ad valorem es el **valor en aduana** en pesos. Las tasas aplicables son las vigentes en la fecha que señala la ley (art. 56): si un decreto cambia el arancel, importa la fecha de la operación, no la de tu pedido.

## Cuándo el IGI pesa más
- Cuando el producto viene de un país **sin tratado** y la fracción fue de las aumentadas en 2026.
- En sectores sensibles con aranceles altos (textil, calzado, algunos alimentos).
- En productos de bajo valor por kilo con arancel específico.
> El IGI se lee en la fracción; su base es el valor en aduana; su tasa depende del origen y de la fecha.
@legal
LIGIE, arts. 1 (tarifa) y 12 (tipos de aranceles). Ley Aduanera, arts. 51, 56 y 80. Ley de Comercio Exterior, art. 12.
@verif aranceles2026 igiEjemplo
@ej
**Tres cálculos de Ramiro (cifras ficticias).** Valor en aduana de cada mercancía: $100,000.
1. Guantes, ad valorem 20 %: $20,000.
2. Artículo con arancel específico de $1.50 por kg, 2,000 kg: $3,000.
3. Artículo con arancel mixto de $1.50 por kg + 10 %, 2,000 kg: $3,000 + $10,000 = $13,000.
@prac
Si tu fracción tiene arancel específico, verifica la unidad de medida (kilos, pares, litros) y la cantidad exacta que declararás: un error en kilos cambia el impuesto.
@err
- Aplicar la tasa al valor de la factura en lugar del valor en aduana.
- Usar el arancel preferencial sin prueba de origen.
- Olvidar la parte específica de un arancel mixto.
@act
Calcula el IGI: valor en aduana $250,000; arancel mixto de $2 por par + 5 %; 3,000 pares.
@sol
Específico: 3,000 × $2 = $6,000. Ad valorem: 5 % × $250,000 = $12,500. IGI total: $18,500.
@quiz
? ¿Sobre qué se calcula el IGI ad valorem?
* Sobre el valor en aduana en pesos
- Sobre el precio de venta
- Sobre el flete nacional
> La base es el valor en aduana.
?n Valor en aduana $250,000; arancel de $2 por par + 5 %; 3,000 pares. ¿IGI total? | 18500 | 0.5 | MXN
> 6,000 + 12,500 = 18,500.
?v Un arancel mixto combina una cuota por unidad y un porcentaje.
> Se suman ambas partes.
? ¿Qué permite pagar un arancel preferencial?
- Pagar en efectivo
* Un tratado con prueba de origen válida, un programa o un cupo
- Tener muchos clientes
> Sin prueba de origen se paga el general.
?f Si un decreto cambia el arancel, siempre se aplica la tasa de la fecha del pedido al proveedor.
> Se aplica la vigente en la fecha que señala la ley para la operación.
@res
- El IGI es el arancel de la tarifa.
- Puede ser ad valorem, específico o mixto.
- Hay aranceles exentos, generales y preferenciales.
- La base es el valor en aduana; la tasa, la vigente en la fecha legal.
- Los aranceles de 2026 a países sin tratado elevan mucho el IGI.
@glos impuesto general de importación; arancel ad valorem; arancel específico; arancel mixto
`);

C("8.3", `
@sit Marisol importó licuadoras en 2025 con un arancel bajo. En enero de 2026 su agente le dice que la tasa de su fracción subió mucho para mercancía de China. Tiene que recalcular todo.
@obj
- Explicar el decreto de aranceles a países sin tratado vigente desde 2026.
- Saber cómo identificar si una fracción fue afectada.
- Evaluar opciones legales frente al aumento.
@exp
## El decreto
Por decreto publicado en el DOF el **29 de diciembre de 2025**, vigente desde el **1 de enero de 2026**, se modificó la tarifa para aumentar el arancel de {{tasa:aranceles2026}}, aplicable a mercancías originarias de **países con los que México no tiene tratado** de libre comercio. Según los análisis publicados, la mayoría de esas fracciones quedó en tasas de 25 % y 35 %.

## A quién afecta
- **Países:** principalmente China, y también otros sin tratado con México (por ejemplo, Corea del Sur, India, Taiwán, Tailandia, Indonesia).
- **Sectores:** entre otros, textiles y confección, calzado, acero y sus manufacturas, autopartes, electrodomésticos, plásticos, muebles, juguetes y diversos bienes de consumo.
- **No afecta** a mercancías originarias de países con tratado que se importan con preferencia y prueba de origen válida.

## Cómo saber si te afecta
1. Confirma tu **fracción y NICO**.
2. Consulta en SNICE o en el decreto la **tasa general vigente** de tu fracción.
3. Compárala con la de 2025.
4. Revisa el **país de origen** real (no el de procedencia).

## Opciones legales
| Opción | Comentario |
|---|---|
| Cambiar a un proveedor de un **país con tratado** | Solo si la mercancía es **originaria** de ese país conforme a la regla de origen |
| Usar **PROSEC** o **Regla Octava** | Para empresas productoras registradas, con insumos para producción (no para reventa) |
| Programas de **importación temporal** (IMMEX) | Si la mercancía se transforma y se exporta |
| Reformular el **precio** o el producto | Absorber parte del aumento o buscar otros modelos |
| Comprar a un **importador nacional** | Si su escala le da mejores condiciones |
!! **Triangular** (hacer pasar mercancía china por otro país para fingir otro origen) es ilegal: es declarar un origen falso, con sanciones severas (lección 25.3).

## Efectos observados
Los reportes de 2026 indican caídas importantes de las importaciones de las fracciones afectadas y de China en particular. Para el importador pequeño, el aumento puede cambiar por completo la rentabilidad de un producto.
!! Algunas fuentes mencionan modificaciones adicionales de fracciones durante 2026. Consulta siempre la tasa vigente de tu fracción en el DOF o en SNICE.
> Antes de pedir a China en 2026, consulta la tasa vigente de tu fracción y recalcula tu costo.
@legal
Decreto por el que se modifica la Tarifa de la LIGIE (DOF 29/12/2025). Constitución, art. 131. Ley de Comercio Exterior, art. 4.
@verif aranceles2026
@ej
**El recálculo de Marisol (cifras ficticias).** Valor en aduana: $714,386.75.
1. Con un arancel de 10 % (supuesto de antes): IGI $71,438.68.
2. Con un arancel de 35 % (supuesto de 2026): IGI $250,035.36.
3. Diferencia de IGI: $178,596.68, más el IVA sobre esa diferencia ($28,575.47), aunque el IVA sea acreditable.
4. Por licuadora, el costo real sube unos $89. Marisol revisa su precio y busca alternativas legales.
@herr S1
@prac
Haz dos escenarios en el simulador: uno con el arancel anterior y otro con el vigente. La diferencia te dice cuánto te afecta el decreto.
@err
- Usar el arancel de 2025 en cotizaciones de 2026.
- Confundir país de procedencia con país de origen.
- Intentar triangular el origen.
@act
Calcula el aumento de IGI para un valor en aduana de $400,000 si la tasa pasa de 15 % a 35 %.
@sol
IGI antes: $60,000. IGI después: $140,000. Aumento: $80,000 (más el IVA correspondiente a esa diferencia).
@quiz
? ¿Cuándo entró en vigor el aumento de aranceles a países sin tratado?
* El 1 de enero de 2026
- El 1 de julio de 2020
- El 1 de enero de 2030
> El decreto se publicó el 29 de diciembre de 2025.
?n Valor en aduana $400,000. Si el arancel pasa de 15 % a 35 %, ¿cuánto aumenta el IGI? | 80000 | 0.5 | MXN
> 140,000 − 60,000 = 80,000.
?v El aumento no afecta a mercancía originaria de países con tratado importada con preferencia.
> Con prueba de origen válida.
? ¿Qué opción es ilegal frente al aumento?
- Cambiar a un proveedor de un país con tratado cuya mercancía sea originaria
* Triangular la mercancía para fingir otro origen
- Usar PROSEC si eres empresa productora registrada
> La triangulación es declarar un origen falso.
?f El aumento aplica igual a todas las fracciones de la tarifa.
> Aplica a 1,463 fracciones específicas.
@res
- Desde 2026, 1,463 fracciones tienen aranceles de 5 % a 50 % para países sin tratado.
- Afecta sobre todo a China y otros países sin tratado.
- Revisa la tasa vigente de tu fracción y el país de origen.
- Hay opciones legales: proveedores con tratado, PROSEC, IMMEX, ajuste de precios.
- Triangular es ilegal.
@glos aranceles 2026; país de origen; triangulación; PROSEC
`);

C("8.4", `
@sit Sofía ve en un pedimento de Ramiro «DTA: $0» y en el suyo «DTA: $5,715». En otro, de unos vinos de España, el DTA era una cantidad fija. ¿Cuál es la regla?
@obj
- Explicar qué es el derecho de trámite aduanero (DTA) y su fundamento.
- Distinguir las modalidades: ad valorem, cuota fija y casos especiales.
- Calcular el DTA en una importación.
@exp
## Qué es
El **derecho de trámite aduanero (DTA)** es un **derecho** (no un impuesto) que se paga por los servicios de la aduana en las operaciones aduaneras. Está en el **art. 49 de la Ley Federal de Derechos** y se paga en el pedimento.

## Modalidades principales
| Supuesto | Cómo se calcula |
|---|---|
| Importación **sin trato preferencial** (por ejemplo, de China) | **8 al millar** del valor en aduana ({{tasa:dtaMillar}}) |
| Importación con **trato preferencial de un tratado** y otros supuestos | **Cuota fija** por operación ({{tasa:dtaCuota}}, según el Anexo 4 de la RMF 2026) |
| Mercancía **originaria del T-MEC** | Tratamiento especial ({{tasa:dtaTmec}}) |
| Otros regímenes (temporales, IMMEX, etc.) | Tasas o cuotas propias |
Las cuotas se **actualizan cada año** por inflación y se publican en el anexo correspondiente de la Resolución Miscelánea Fiscal.

## El criterio de la Suprema Corte
En noviembre de 2026, la Suprema Corte negó un amparo contra el cobro diferenciado del DTA (8 al millar sin tratado y cuota fija con tratado) y confirmó su constitucionalidad.

## Cálculo
DTA ad valorem = valor en aduana × 8 / 1,000.
Ejemplo: $714,386.75 × 0.008 = $5,715.09.

## Lugar en la cascada
El DTA forma parte de la **base del IVA**: valor en aduana + IGI + DTA + … Por eso un DTA más alto también aumenta un poco el IVA.
> Sin tratado, 8 al millar. Con tratado, cuota fija. Con T-MEC, revisa el trato especial. Verifica siempre las cuotas del año.
@legal
Ley Federal de Derechos, art. 49. Resolución Miscelánea Fiscal para 2026, Anexo 4 (cuotas actualizadas). SCJN, amparo en revisión 199/2025.
@verif dtaMillar dtaCuota dtaTmec
@herr C6
@ej
**Los tres pedimentos.**
1. Sofía, cosméticos de Corea (sin tratado): $714,386.75 × 0.008 = $5,715.09.
2. Vinos de España con preferencia del tratado con la UE: cuota fija ≈ $461.61 (verifica la cuota del año).
3. Ramiro, balatas originarias del T-MEC: trato especial; en su caso, $0.
@prac
Pregunta a tu agente aduanal qué modalidad de DTA aplicará a tu operación y por qué, y verifica la cuota vigente del año.
@err
- Aplicar 8 al millar a una operación que corresponde a cuota fija.
- Usar la cuota fija de un año anterior.
- Olvidar el DTA en la base del IVA.
@act
Calcula el DTA a 8 al millar de una importación con valor en aduana de $1,250,000.
@sol
$1,250,000 × 8 / 1,000 = $10,000.
@quiz
? ¿Dónde está regulado el DTA?
* En el art. 49 de la Ley Federal de Derechos
- En la Ley del IVA
- En la Constitución
> Es un derecho por servicios aduaneros.
?n Valor en aduana $1,250,000 sin trato preferencial. ¿DTA a 8 al millar? | 10000 | 0.5 | MXN
> 1,250,000 × 0.008 = 10,000.
?v El DTA forma parte de la base del IVA en la importación.
> Base: valor en aduana + IGI + DTA + demás contribuciones.
? Para mercancía con trato preferencial de un tratado, el DTA suele ser…
- 8 al millar
* Una cuota fija por operación
- El 16 %
> Las cuotas se actualizan cada año.
?f Las cuotas fijas del DTA nunca cambian.
> Se actualizan cada año.
@res
- El DTA es un derecho de la Ley Federal de Derechos (art. 49).
- Sin trato preferencial: 8 al millar del valor en aduana.
- Con tratado: cuota fija; con T-MEC: trato especial.
- La SCJN confirmó el cobro diferenciado en 2026.
- El DTA forma parte de la base del IVA.
@glos DTA; cuota fija; al millar
`);

C("8.5", `
@sit Marisol tiene que pagar $138,076.67 de IVA en la aduana, más que el arancel. Se asusta: «¿Pierdo ese dinero?». Su contador le explica cómo funciona.
@obj
- Calcular la base y el monto del IVA en la importación.
- Explicar el acreditamiento del IVA y su efecto en el flujo de efectivo.
- Conocer casos de exención y tasas especiales.
@exp
## La importación causa IVA
La Ley del IVA grava la importación de bienes (art. 1, fracción IV). La tasa general es de {{tasa:iva}}.

## La base
La base del IVA en la importación es (art. 27):
> **Valor en aduana + IGI + demás contribuciones y aprovechamientos que se paguen con motivo de la importación** (DTA, cuotas compensatorias, IEPS…).
Por eso el IVA de una importación se calcula «sobre» los demás impuestos.

## Fórmula
IVA = (valor en aduana + IGI + DTA + cuota compensatoria + IEPS) × 16 %.

## El acreditamiento
Si eres contribuyente del IVA y vendes con IVA, el IVA que pagas al importar es **acreditable**: lo restas del IVA que cobras a tus clientes en tu declaración mensual (con los requisitos de la ley: que sea estrictamente indispensable para tu actividad, que se haya pagado efectivamente, entre otros). En la práctica:
- **No es un costo final**, pero **sí un desembolso**: lo pagas al importar y lo recuperas después.
- Si tus ventas tardan, tendrás **saldo a favor**; puede pedirse en devolución o compensarse, según las reglas.

## Exenciones y casos especiales
Algunas importaciones están exentas de IVA (art. 25 de la Ley del IVA), por ejemplo las que no causan IGI por ciertos supuestos, las de bienes cuya enajenación en México esté exenta (como muchos alimentos y medicinas, que tienen tasa 0 % en su venta y tratamiento correspondiente al importar) y otros casos. Revisa tu producto con tu contador.

## Región fronteriza
El estímulo de IVA en la región fronteriza ({{tasa:ivaFrontera}}) aplica a ciertas **ventas** en esa región, no al IVA del pedimento.
> El IVA de importación no es un gasto si lo acreditas, pero sí exige liquidez: planea tu flujo.
@legal
Ley del IVA, arts. 1, fracción IV, 4, 5, 24, 25, 27 y 28. Decreto de estímulos fiscales en la región fronteriza (vigente por periodos).
@verif iva ivaFrontera
@ej
**El IVA de Marisol (caso 26.1, estimado).**
1. Valor en aduana: $714,386.75.
2. IGI: $142,877.35. DTA: $5,715.09.
3. Base: $714,386.75 + $142,877.35 + $5,715.09 = $862,979.19.
4. IVA: 16 % = $138,076.67.
5. En los meses siguientes vende sus licuadoras y cobra IVA; acredita los $138,076.67 contra ese IVA cobrado.
@prac
Ten listo el dinero del IVA antes del despacho y pide a tu contador que registre el IVA del pedimento el mismo mes para acreditarlo a tiempo.
@err
- Calcular el IVA solo sobre el valor de la factura.
- Pensar que no hay que pagar el IVA porque «se recupera».
- No acreditar el IVA por falta del pedimento en contabilidad.
@act
Calcula el IVA: valor en aduana $500,000, IGI 25 %, DTA 8 al millar, sin IEPS ni cuotas.
@sol
IGI $125,000; DTA $4,000; base $629,000; IVA $100,640.
@quiz
? ¿Cuál es la base del IVA en la importación?
* Valor en aduana + IGI + demás contribuciones pagadas con motivo de la importación
- Solo el valor de la factura
- El precio de venta
> Art. 27 de la Ley del IVA.
?n Valor en aduana $500,000, IGI 25 % y DTA 8 al millar. ¿Cuánto IVA (16 %)? | 100640 | 0.5 | MXN
> Base 629,000 × 16 % = 100,640.
?v El IVA de importación es acreditable para quien realiza actividades gravadas.
> Se resta del IVA que cobra al vender.
? ¿Qué implica el IVA de importación para tu flujo de efectivo?
- Nada
* Lo pagas al importar y lo recuperas después
- Lo paga el proveedor
> Es un desembolso que se recupera.
?f El estímulo de IVA de la región fronteriza reduce el IVA del pedimento.
> Aplica a ciertas ventas en la región, no al pedimento.
@res
- La importación causa IVA a la tasa general.
- La base incluye valor en aduana, IGI, DTA, cuotas e IEPS.
- El IVA es acreditable, pero requiere liquidez.
- Hay exenciones y tratamientos especiales.
- El estímulo fronterizo no aplica al pedimento.
@glos IVA; base del IVA; acreditamiento del IVA; saldo a favor
`);

C("8.6", `
@sit Sofía quiere importar bebidas energizantes de Corea además de cosméticos. Su agente le advierte: «Esas pagan IEPS, y en 2026 cambiaron varias cuotas».
@obj
- Identificar los bienes que causan IEPS al importarse.
- Calcular el IEPS ad valorem y por cuota.
- Conocer los cambios de 2026.
@exp
## Qué es
El **impuesto especial sobre producción y servicios (IEPS)** grava la enajenación y la **importación** de ciertos bienes. Al importar se paga en el pedimento y forma parte de la base del IVA.

## Bienes gravados (selección)
| Bien | Forma del impuesto (orientativa) |
|---|---|
| Bebidas alcohólicas y cerveza | Tasa según la graduación alcohólica (por ejemplo, 26.5 %, 30 % o 53 %) |
| Cigarros y otros tabacos | Tasa ad valorem más cuota por pieza (2026: {{tasa:iepsTabaco}}) |
| Bebidas saborizadas con azúcares añadidos o edulcorantes | Cuota por litro (2026: {{tasa:iepsBebidas}}) |
| Bebidas energizantes | Tasa ad valorem |
| Alimentos no básicos con alta densidad calórica | Tasa ad valorem |
| Combustibles fósiles y automotrices | Cuotas por unidad |
| Plaguicidas | Tasa según su toxicidad |
| Otros productos con nicotina (2026) | Tasa ad valorem |

## La base en la importación
Para el IEPS ad valorem, la base es en general el **valor en aduana más el IGI** (art. 14 de la Ley del IEPS). Para las cuotas, se multiplica la cuota por la cantidad (litros, piezas…).

## Acreditamiento
El IEPS de importación puede ser acreditable en ciertos casos (cuando se enajena el mismo bien gravado), con los requisitos de la ley. Pregunta a tu contador.

## Cambios de 2026
El paquete económico 2026 aumentó, entre otros, la cuota de las bebidas saborizadas (alrededor de un 87 %), la tasa del tabaco y gravó otros productos con nicotina; también creó un IEPS a videojuegos violentos (revisa si aplica a su importación).
> Si tu producto se come, se bebe, se fuma o es combustible, revisa el IEPS antes de calcular.
@legal
Ley del IEPS, arts. 1, 2, 2-A, 3 y 14 (base en la importación), reformada para 2026 (DOF 07/11/2025).
@verif iepsBebidas iepsTabaco
@ej
**Bebidas saborizadas de Sofía (cifras ficticias).**
1. 10,000 litros de bebida con azúcar añadida.
2. Cuota 2026 ≈ $3.08 por litro → IEPS ≈ $30,800.
3. Valor en aduana $200,000; IGI 20 %: $40,000; DTA $1,600.
4. Base del IVA: $200,000 + $40,000 + $1,600 + $30,800 = $272,400 → IVA $43,584.
5. Además, debe cumplir la NOM-051 de etiquetado y requisitos sanitarios.
@prac
Si tu producto causa IEPS, revisa también sus obligaciones posteriores (registro, información, etiquetado) con tu contador: el IEPS tiene obligaciones propias.
@err
- Olvidar el IEPS en bebidas con edulcorantes.
- Calcular el IEPS ad valorem sin incluir el IGI en la base.
- Usar cuotas del año anterior.
@act
Calcula el IEPS de una cerveza con tasa de 26.5 %: valor en aduana $100,000, IGI 20 %.
@sol
Base: $100,000 + $20,000 = $120,000. IEPS: 26.5 % × $120,000 = $31,800.
@quiz
? ¿Cuál es la base del IEPS ad valorem en la importación?
* Valor en aduana + IGI
- Solo el valor de la factura
- El precio al público
> Art. 14 de la Ley del IEPS.
?n Valor en aduana $100,000, IGI 20 % y tasa de IEPS de 26.5 %. ¿Cuánto IEPS? | 31800 | 0.5 | MXN
> 26.5 % de 120,000.
?v El IEPS forma parte de la base del IVA en la importación.
> Se suma a la base.
? ¿Qué bien NO causa IEPS en general?
- Cerveza
- Cigarros
* Una licuadora
> Los electrodomésticos no causan IEPS.
?f Las cuotas del IEPS de 2026 son iguales a las de 2025.
> Varias aumentaron.
@res
- El IEPS grava la importación de bebidas, tabaco, combustibles, alimentos calóricos y otros.
- Puede ser ad valorem o por cuota.
- La base ad valorem es valor en aduana + IGI.
- El IEPS forma parte de la base del IVA.
- En 2026 subieron varias cuotas y tasas.
@glos IEPS; cuota por litro; bebidas saborizadas
`);

C("8.7", `
@sit Ramiro consulta en SNICE una fracción de lámina de acero y ve: «Cuota compensatoria: 25.7 % para el país X, empresa Y». ¿Se suma al arancel?
@obj
- Explicar qué es una cuota compensatoria y por qué existe.
- Saber cómo se consulta y cómo se calcula.
- Reconocer el riesgo de eludirla.
@exp
## Qué es
La **cuota compensatoria** es un cobro que se impone a mercancías importadas en condiciones de **prácticas desleales**: dumping (precio por debajo del valor normal) o subvenciones del gobierno exportador, cuando causan daño a la industria nacional. Se determina tras una **investigación** de la Secretaría de Economía y se publica en el DOF.

## Características
- Se aplica **por país de origen** y a veces **por empresa exportadora**; otras empresas del mismo país pueden tener una cuota distinta («las demás»).
- Puede ser un **porcentaje** del valor o una **cantidad por unidad**.
- Se paga **además** del IGI y forma parte de la **base del IVA**.
- Tiene una vigencia y puede revisarse o eliminarse.

## Cómo saber si aplica
1. Confirma la fracción y el país de origen real.
2. Consulta en SNICE y en las resoluciones de la SE publicadas en el DOF.
3. Si el exportador tiene una cuota propia, necesitas demostrar que la mercancía viene de esa empresa.

## El riesgo de eludirla
Declarar otro país de origen o hacer pasar la mercancía por un tercer país para eludir una cuota compensatoria es una **infracción grave** y puede ser delito. Además, las reglas pueden exigir **certificados de país de origen** para mercancías idénticas o similares a las que tienen cuota, aunque vengan de otro país.
> Una cuota compensatoria puede costar más que el propio arancel. Revisa siempre el país de origen y la empresa.
@legal
Ley de Comercio Exterior, arts. 28 a 89 (prácticas desleales y cuotas compensatorias) y su reglamento. Ley Aduanera, art. 51 (cuotas compensatorias como contribuciones al comercio exterior para efectos del despacho). Resoluciones de la SE en el DOF.
@verif iva dtaMillar
@ej
**La lámina de Ramiro (cifras ficticias).** Valor en aduana $300,000; IGI 10 %; cuota compensatoria 25 %; DTA 8 al millar.
1. IGI: $30,000.
2. Cuota compensatoria: $75,000.
3. DTA: $2,400.
4. Base del IVA: $300,000 + $30,000 + $2,400 + $75,000 = $407,400 → IVA $65,184.
5. La cuota compensatoria pesa más del doble que el IGI.
@prac
Si compras productos que históricamente han tenido investigaciones antidumping (acero, algunos químicos, ciertos productos de consumo), consulta el estado de las cuotas antes de cotizar.
@err
- Revisar solo el arancel y no la cuota compensatoria.
- Confiar en que «todas las empresas del país pagan lo mismo».
- Intentar disfrazar el origen.
@act
Calcula la cuota compensatoria y el IVA: valor en aduana $200,000, IGI 15 %, cuota compensatoria de 30 %, DTA 8 al millar.
@sol
IGI $30,000; cuota $60,000; DTA $1,600; base $291,600; IVA $46,656.
@quiz
? ¿Por qué se impone una cuota compensatoria?
* Por prácticas desleales como el dumping o las subvenciones que dañan a la industria nacional
- Para pagar el flete
- Por usar paquetería
> Tras una investigación de la SE.
?n Valor en aduana $200,000 y cuota compensatoria de 30 %. ¿Cuánto es la cuota? | 60000 | 0.5 | MXN
> 30 % de 200,000.
?v La cuota compensatoria forma parte de la base del IVA.
> Se suma a la base.
? ¿De qué puede depender la cuota compensatoria?
- Del color del producto
* Del país de origen y, a veces, de la empresa exportadora
- Del agente aduanal
> Se fija por país y empresa.
?f Hacer pasar la mercancía por otro país para eludir la cuota es legal.
> Es una infracción grave y puede ser delito.
@res
- Las cuotas compensatorias corrigen prácticas desleales.
- Dependen del país de origen y a veces de la empresa.
- Se pagan además del IGI y entran en la base del IVA.
- Se consultan en SNICE y en el DOF.
- Eludirlas disfrazando el origen es ilegal.
@glos cuota compensatoria; dumping; subvención; valor normal
`);

C("8.8", `
@sit En el cuadro de liquidación del pedimento de Marisol aparece «PRV $350». No es un impuesto ni un honorario del agente. ¿Qué es?
@obj
- Explicar qué es la prevalidación del pedimento y su cobro.
- Identificar otros cargos menores que pueden aparecer en el pedimento.
- Verificar los montos vigentes.
@exp
## La prevalidación
Antes de que el pedimento se valide en el sistema de la aduana, pasa por una **prevalidación electrónica**: una revisión automática de que los datos sean congruentes con los catálogos y registros (RFC, padrón, encargo conferido, fracción, permisos). La realizan prevalidadores autorizados y por ello se paga un **aprovechamiento** y una **contraprestación**, que aparecen en el cuadro de liquidación (comúnmente con la clave PRV y, en su caso, el IVA correspondiente).

## Cuánto es
Según el análisis de las RGCE 2026 (regla 1.8.3), el aprovechamiento por prevalidación subió de $310 a **$350** por pedimento ({{tasa:prevalidacion}}). Se paga **por pedimento**, no por partida. Verifica el texto vigente de la regla.

## Otros cargos que pueden aparecer
| Concepto | Cuándo |
|---|---|
| IVA de la prevalidación | Sobre la contraprestación, según el caso |
| Multas | Si hay una infracción y se paga con el pedimento |
| Recargos y actualizaciones | En rectificaciones o pagos extemporáneos |
| Impuesto sobre automóviles nuevos | En la importación de ciertos vehículos |
| Derechos especiales | En ciertos regímenes o servicios |

## Por qué importa
Aunque es poco dinero en un contenedor, en importaciones pequeñas y frecuentes la prevalidación y los gastos fijos pesan mucho. Por eso conviene **consolidar** pedidos en menos pedimentos cuando sea posible.
> La prevalidación es un costo fijo por pedimento: menos pedimentos, menos cargos fijos.
@legal
Ley Aduanera, art. 16-A (prevalidación). RGCE 2026, regla 1.8.3 (aprovechamiento y contraprestación).
@verif prevalidacion prevalidacionAnterior
@ej
**Consolidar o no (estimado).** Sofía hace 12 pedidos pequeños al año, cada uno con su pedimento.
1. Prevalidación: 12 × $350 = $4,200, más honorarios fijos de 12 × $3,500 = $42,000.
2. Si consolida en 4 pedidos: 4 × $350 = $1,400 y 4 × $3,500 = $14,000.
3. Ahorro en cargos fijos: $30,800 al año, a cambio de más inventario y más dinero inmovilizado.
@prac
Calcula cuántos pedidos al año te conviene hacer equilibrando costos fijos por pedimento con el costo de tener inventario.
@err
- Ignorar los cargos fijos en importaciones pequeñas.
- Usar el monto de la prevalidación de años anteriores.
- Confundir la prevalidación con los honorarios del agente.
@act
Calcula el costo anual de prevalidación si haces 20 pedimentos al año con el monto de 2026 reportado.
@sol
20 × $350 = $7,000 (más el IVA de la contraprestación, si aplica).
@quiz
? ¿Qué es la prevalidación?
* Una revisión electrónica previa a la validación del pedimento, por la que se paga un aprovechamiento
- El arancel
- La comisión del banco
> La realizan prevalidadores autorizados.
?n Si haces 20 pedimentos al año y la prevalidación es de $350, ¿cuánto pagas en total? | 7000 | 0 | MXN
> 20 × 350 = 7,000.
?v La prevalidación se paga por pedimento, no por partida.
> Es un costo fijo por operación.
? ¿Qué regla de las RGCE regula el monto de la prevalidación?
- 1.3.3
* 1.8.3
- 3.7.35
> La regla 1.8.3.
?f La prevalidación forma parte de los honorarios del agente aduanal.
> Es un cargo aparte del cuadro de liquidación.
@res
- La prevalidación revisa electrónicamente el pedimento antes de validarlo.
- En 2026 se reporta un aprovechamiento de $350 por pedimento.
- Pueden aparecer otros cargos: IVA de la contraprestación, multas, recargos.
- Los cargos fijos pesan en importaciones pequeñas.
- Consolidar pedidos reduce cargos fijos.
@glos prevalidación; aprovechamiento; costo fijo por pedimento
`);

C("8.9", `
@sit Ramiro creía que el flete era «lo que cobra el camión». Al revisar su primera cuenta encontró: recolección, cruce, transfer, almacenaje en patio, maniobras, demoras y seguro. ¿Qué es cada cosa y cuánto suele costar?
@obj
- Identificar los costos logísticos de origen, tránsito y destino.
- Estimar rangos de costos con cotizaciones reales.
- Evitar costos sorpresa como almacenaje y demoras.
@exp
## Costos por tramo
| Tramo | Conceptos típicos |
|---|---|
| **Origen** | Recolección en fábrica, gastos de terminal de origen, despacho de exportación, documentación |
| **Internacional** | Flete marítimo, aéreo o terrestre; recargos (combustible, temporada alta, seguridad); seguro de carga |
| **Destino** | Gastos de la naviera o del agente naviero, liberación del BL, maniobras de terminal, almacenaje, revisión previa, demoras de contenedor |
| **Cruce terrestre** | Transfer (cruce del remolque por la frontera), patio, inspecciones |
| **Nacional** | Flete hasta tu bodega, maniobras de descarga, custodia si aplica |

## Rangos orientativos (2026, muy variables)
| Concepto | Rango estimado |
|---|---|
| Contenedor de 20 pies Asia–Pacífico mexicano | De 1,500 a 4,000 USD o más, según la temporada |
| Carga consolidada Asia–México | De 60 a 150 USD por metro cúbico más gastos mínimos |
| Aéreo Asia–México | De 4 a 9 USD por kilo cobrable |
| Seguro de carga | De 0.2 % a 0.6 % del valor asegurado |
| Maniobras y gastos de terminal en puerto | De $5,000 a $15,000 por contenedor |
| Flete terrestre Manzanillo–Guadalajara (contenedor) | De $20,000 a $35,000 |
| Transfer en Nuevo Laredo | De 100 a 250 USD por cruce |
!! Estos rangos son **estimaciones** para ejercicios. Los fletes cambian cada semana: pide cotizaciones por escrito y con vigencia.

## Costos sorpresa
- **Almacenaje** después de los días libres.
- **Demoras** de contenedor de la naviera.
- **Recargos** de temporada alta o por congestión.
- **Revisiones** adicionales y posicionamiento para reconocimiento.
- **Reexpediciones** por errores de documentos.
> Pide cotizaciones «puerta a puerta» que incluyan origen, flete, destino y nacional, y pregunta por días libres y recargos.
@legal
Contratos de transporte y tarifas de terminales y navieras. Ley Aduanera, art. 65 (el flete y seguro hasta el lugar de entrada son incrementables).
@ej
**La cuenta de Ramiro (camión Houston–Monterrey, estimada).**
1. Flete Houston–Laredo: 650 USD.
2. Transfer a Nuevo Laredo: 180 USD.
3. Flete Nuevo Laredo–Monterrey: $4,500.
4. Seguro: 0.3 % de 8,500 USD = 25.50 USD.
5. Patio y maniobras: $1,800.
6. Para el valor en aduana suma: flete hasta la frontera (650 USD), transfer (180 USD) y seguro (25.50 USD); el flete posterior no.
@herr C4
@prac
Compara al menos tres cotizaciones y fíjate en lo que **no** incluyen. La más barata suele dejar fuera los gastos de destino.
@err
- Comparar solo el flete internacional.
- No preguntar por días libres y demoras.
- No asegurar la carga.
@act
Con la calculadora C4, compara marítimo, aéreo y terrestre para 800 kg y 4 m³ con las tarifas precargadas. ¿Cuál es más barato y cuál más rápido?
@sol
Con los valores precargados, el marítimo suele ser el más barato y el aéreo el más rápido; el terrestre solo aplica si el origen está en Norteamérica. Lo importante es observar cómo el peso cobrable y los días cambian el total.
@quiz
? ¿Cuál es un costo de destino?
* Maniobras de la terminal y liberación del BL
- Recolección en la fábrica
- Despacho de exportación en origen
> Ocurren en el puerto mexicano.
? ¿Qué es el transfer en la frontera terrestre?
- Un impuesto
* El cruce del remolque de un lado al otro de la frontera
- Un tipo de contenedor
> Lo hace un transportista especializado.
?v Los fletes internacionales cambian con frecuencia según temporada y demanda.
> Pide cotizaciones con vigencia.
?n El seguro es de 0.3 % sobre 8,500 USD. ¿Cuánto cuesta en USD? | 25.5 | 0.5 | USD
> 8,500 × 0.003 = 25.50.
?f La cotización más barata siempre incluye todos los gastos de destino.
> Suele dejar fuera gastos de destino.
@res
- Los costos logísticos se dividen en origen, internacional, destino, cruce y nacional.
- Los rangos son muy variables: usa cotizaciones reales.
- Almacenaje, demoras y recargos son costos sorpresa frecuentes.
- Solo el transporte y seguro hasta la entrada son incrementables.
- Compara cotizaciones completas puerta a puerta.
@glos flete; transfer; recargo de temporada alta; gastos en destino
`);

C("8.10", `
@sit El agente de Sofía le envía una cotización: «Honorarios 0.45 % sobre valor, mínimo $3,500; servicios complementarios $1,200; revisión previa $600; manejo de anticipos 2 %». ¿Es caro o barato?
@obj
- Leer una cotización de agente aduanal.
- Distinguir honorarios, servicios complementarios y gastos por cuenta del cliente.
- Negociar con información.
@exp
## Formas de cobro
| Forma | Cómo funciona |
|---|---|
| **Porcentaje sobre el valor** con mínimo | Por ejemplo, de 0.2 % a 0.6 % del valor en aduana, con un mínimo por pedimento |
| **Cuota fija** por pedimento | Común en operaciones repetitivas |
| **Paquete** por operación | Incluye honorarios y ciertos servicios |
!! Los montos son referencias para ejercicios: cada agente fija sus tarifas. Pide siempre cotización por escrito.

## Qué suele cobrarse aparte
- **Servicios complementarios:** captura, digitalización de documentos, transmisión electrónica, manejo de expediente.
- **Revisión previa** y toma de muestras.
- **Clasificación especial** o asesoría en NOM y permisos.
- **Gastos por cuenta del cliente** (los paga el agente y te los cobra con comprobantes): maniobras, almacenaje, prevalidación, fletes locales.
- **Comisión por manejo de anticipos** o financiamiento de impuestos (si el agente adelanta dinero).

## La cuenta de gastos
Al terminar, el agente entrega una **cuenta de gastos** con:
- Contribuciones del pedimento (comprobadas con el pedimento).
- Gastos de terceros (con sus CFDI o comprobantes).
- Honorarios y servicios del agente (con su CFDI).
- Anticipos recibidos y saldo.

## Cómo comparar
Calcula el **total por operación** con tu caso real (valor, número de partidas, revisión previa sí o no), no solo el porcentaje. Un porcentaje bajo con muchos cargos extra puede salir más caro que uno más alto «todo incluido».
> Compara el total por operación con tus datos reales y exige cuenta de gastos con comprobantes.
@legal
Ley Aduanera, arts. 160 y 162 (obligaciones del agente aduanal). Código Fiscal de la Federación, art. 29 (CFDI por honorarios).
@ej
**La cotización de Sofía (estimada).** Valor en aduana $300,000.
1. Honorarios 0.45 %: $1,350 → aplica el mínimo de $3,500.
2. Servicios complementarios: $1,200. Revisión previa: $600.
3. Si el agente adelanta $60,000 de impuestos con 2 % por manejo: $1,200.
4. Total de servicios del agente: $6,500 (más IVA de los servicios), sin contar contribuciones ni maniobras.
5. Sofía decide pagar los impuestos con su propia cuenta para evitar el 2 %.
@prac
Pide a dos o tres agentes que coticen el mismo caso concreto (tu producto, tu aduana, tu valor). Compara el total y la calidad del servicio.
@err
- Comparar solo el porcentaje de honorarios.
- Aceptar cuentas de gastos sin comprobantes.
- Olvidar el IVA de los servicios del agente.
@act
Calcula los honorarios: 0.35 % sobre un valor en aduana de $1,600,000, con mínimo de $3,000. ¿Aplica el mínimo?
@sol
0.35 % × $1,600,000 = $5,600. No aplica el mínimo, porque es mayor que $3,000.
@quiz
? ¿Qué documento detalla los gastos que el agente pagó por ti?
* La cuenta de gastos
- El BL
- La lista de empaque
> Con comprobantes de terceros.
?n Honorarios de 0.35 % sobre $1,600,000 con mínimo de $3,000. ¿Cuánto se paga de honorarios? | 5600 | 0.5 | MXN
> 0.35 % de 1,600,000 = 5,600, mayor al mínimo.
?v Un porcentaje de honorarios bajo con muchos cargos extra puede salir más caro.
> Compara el total por operación.
? ¿Qué cargo puedes evitar pagando las contribuciones con tu propia cuenta?
- El IVA
* La comisión por manejo de anticipos o financiamiento
- La prevalidación
> Si el agente no adelanta dinero, no hay comisión por ello.
?f Las contribuciones del pedimento se facturan como honorarios del agente.
> Se comprueban con el pedimento.
@res
- Los agentes cobran por porcentaje con mínimo, cuota fija o paquete.
- Servicios complementarios, revisión previa y gastos de terceros suelen ser aparte.
- La cuenta de gastos debe tener comprobantes.
- Compara el total por operación con tu caso real.
- Pagar tú las contribuciones evita cargos por financiamiento.
@glos honorarios del agente aduanal; servicios complementarios; cuenta de gastos
`);

C("8.11", `
@sit Llegó el momento: Marisol calculará a mano el costo completo de su contenedor de licuadoras, en el orden correcto, y lo comparará con el simulador.
@obj
- Calcular de principio a fin el costo de una importación.
- Obtener el costo por pieza y el precio de venta.
- Interpretar qué conceptos pesan más.
@exp
## Datos del caso (ejemplo estimado)
| Dato | Valor |
|---|---|
| Mercancía | 2,000 licuadoras × 18 USD = 36,000 USD (FOB Shenzhen) |
| Flete marítimo hasta Manzanillo | 2,500 USD |
| Seguro | 0.3 % de (mercancía + flete) |
| Tipo de cambio (ficticio) | 18.50 |
| IGI (ficticio, país sin tratado) | 20 % |
| DTA | 8 al millar |
| IVA | 16 % |
| Prevalidación | $350 |
| Honorarios del agente | $6,500 |
| Maniobras y terminal | $9,000 |
| Flete Manzanillo–Guadalajara | $28,000 |

## Paso a paso
1. **Seguro:** 0.003 × (36,000 + 2,500) = 115.50 USD.
2. **Valor en aduana en dólares:** 36,000 + 2,500 + 115.50 = 38,615.50 USD.
3. **Valor en aduana en pesos:** 38,615.50 × 18.50 = **$714,386.75**.
4. **IGI:** 20 % × 714,386.75 = **$142,877.35**.
5. **DTA:** 714,386.75 × 0.008 = **$5,715.09**.
6. **Base del IVA:** 714,386.75 + 142,877.35 + 5,715.09 = $862,979.19.
7. **IVA:** 16 % × 862,979.19 = **$138,076.67**.
8. **Prevalidación:** $350.
9. **Total de contribuciones:** 142,877.35 + 5,715.09 + 138,076.67 + 350 = **$287,019.11**.
10. **Gastos:** 6,500 + 9,000 + 28,000 = $43,500.
11. **Dinero que sale:** 714,386.75 + 287,019.11 + 43,500 = **$1,044,905.86**.
12. **Costo real** (menos IVA acreditable): 1,044,905.86 − 138,076.67 = **$906,829.19**.
13. **Costo por pieza:** 906,829.19 / 2,000 = **$453.41**.
14. **Precio sin IVA con margen de 35 % sobre el precio:** 453.41 / (1 − 0.35) = **$697.55**; con IVA: $809.16.

## Qué pesa más
- La mercancía es ≈ 73 % del costo real; el IGI, ≈ 16 %; la logística y los gastos (flete, seguro, maniobras, honorarios y flete nacional), ≈ 10 %.
- Un cambio del arancel de 20 % a 35 % subiría el costo por pieza alrededor de $54.
- Si el mercado paga $780 con IVA, el margen real queda por debajo del 35 % deseado: Marisol tendrá que negociar precio, flete o canal de venta.
> Calcular a mano una vez te hace entender el simulador para siempre.
@legal
Fórmulas basadas en la Ley Aduanera (arts. 64 y 65), LIGIE, Ley Federal de Derechos (art. 49), Ley del IVA (arts. 27 y 28) y RGCE (regla 1.8.3). El pedimento real redondea las contribuciones a pesos.
@verif iva dtaMillar prevalidacion igiEjemplo tcEjemplo
@diag D11
@ej
**Comprueba con el simulador.** Abre el simulador S1 y pulsa «Cargar caso 26.1»: debes obtener un valor en aduana de $714,386.75, contribuciones de $287,019.11 y un costo real por pieza de $453.41 (si no cambias los gastos).
@herr S1
@prac
Guarda este caso como plantilla en una hoja de cálculo propia y úsala para comparar con el simulador cada vez que cambies de producto.
@err
- Calcular el IVA antes que el DTA.
- Olvidar el seguro en el valor en aduana.
- Calcular el margen sobre el costo cuando querías margen sobre el precio.
@act
Recalcula el caso con un arancel de 35 % (todo lo demás igual). ¿Cuál es el nuevo costo real por pieza?
@sol
IGI: 35 % × 714,386.75 = $250,035.36. El IVA sube pero es acreditable, así que el costo real aumenta solo por el IGI: 906,829.19 + (250,035.36 − 142,877.35) = $1,013,987.20. Por pieza: ≈ $506.99.
@quiz
?n Con los datos del caso, ¿cuál es el valor en aduana en pesos? | 714386.75 | 0.05 | MXN
> 38,615.50 USD × 18.50.
?n ¿Cuánto es el IVA del caso? | 138076.67 | 0.05 | MXN
> 16 % de 862,979.19.
?n ¿Cuál es el total de contribuciones del pedimento? | 287019.11 | 0.05 | MXN
> IGI + DTA + IVA + prevalidación.
? ¿Por qué se resta el IVA para obtener el costo real?
* Porque es acreditable para un contribuyente con actividades gravadas
- Porque no se paga
- Porque lo paga el proveedor
> Se paga, pero se recupera.
?f En el caso, la logística es el concepto que más pesa en el costo real.
> Pesa más la mercancía y luego el IGI.
@res
- El cálculo sigue el orden: valor en aduana, IGI, DTA, IVA, prevalidación y gastos.
- En el caso, el valor en aduana es $714,386.75 y las contribuciones $287,019.11.
- El costo real por pieza es $453.41, frente a $333 del precio en pesos.
- El arancel es la palanca más sensible en productos de países sin tratado.
- Compara siempre con el simulador S1.
@glos costo por pieza; margen; caso 26.1
`);

Q("M8", `
? ¿Qué concepto se calcula al final de las contribuciones porque su base incluye a los demás?
* El IVA
- El DTA
- El IGI
> La base del IVA incluye IGI, DTA, cuotas e IEPS.
?n Valor en aduana $100,000, IGI 10 %, DTA 8 al millar. ¿Base del IVA? | 110800 | 0.5 | MXN
> 100,000 + 10,000 + 800.
?v La cuota compensatoria se paga además del IGI.
> Y entra en la base del IVA.
? Desde 2026, la prevalidación reportada en las RGCE es de…
* $350 por pedimento
- 16 % del valor
- $10 por partida
> Verifica la regla 1.8.3 vigente.
?f El IEPS aplica a todas las mercancías importadas.
> Solo a ciertos bienes.
`);
