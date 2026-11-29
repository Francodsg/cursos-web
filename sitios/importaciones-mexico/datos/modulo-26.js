// Módulo 26. Casos prácticos con cálculos (todas las cifras son estimadas y ficticias; verifica tasas reales).
C("26.1", `
@sit Marisol importa su primer contenedor: 2,000 licuadoras de una fábrica de Shenzhen, FOB Yantian, con destino a su bodega en Guadalajara. Este caso integra todo el curso.
@obj
- Resolver una importación completa desde China con cálculo de costos.
- Identificar requisitos, documentos y riesgos.
- Fijar un precio de venta y evaluar el margen.
@exp
## Datos (ejemplo estimado)
| Dato | Valor |
|---|---|
| Producto | Licuadora doméstica, 600 W, 127 V (partida 85.09) |
| Cantidad y precio | 2,000 × 18 USD = 36,000 USD, FOB Yantian |
| Flete marítimo (contenedor) | 2,500 USD |
| Seguro | 0.3 % de (mercancía + flete) |
| Tipo de cambio | 18.50 (ficticio) |
| IGI | 20 % (ficticio; verifica tu fracción y el decreto de 2026) |
| DTA | 8 al millar (China sin tratado) |
| Prevalidación | $350 |
| Gastos en México | Agente $6,500; terminal $9,000; flete a Guadalajara $28,000 |

## Requisitos
1. Padrón activo; agente en Manzanillo con encargo conferido.
2. Fracción y NICO confirmados; arancel vigente consultado.
3. NOM de seguridad eléctrica (certificado del modelo) y de información comercial de electrónicos (etiqueta, instructivo y garantía en español).
4. Factura detallada, lista de empaque, BL, manifestación de valor.

## Cálculo
1. Seguro: 0.003 × 38,500 = **115.50 USD**.
2. Valor en aduana: 38,615.50 USD × 18.50 = **$714,386.75**.
3. IGI: **$142,877.35**. DTA: **$5,715.09**.
4. Base del IVA: $862,979.19 → IVA **$138,076.67**.
5. Contribuciones totales con prevalidación: **$287,019.11**.
6. Gastos: $43,500.
7. Costo real (sin IVA acreditable): **$906,829.19** → **$453.41 por pieza**.
8. Precio sin IVA con margen de 35 %: **$697.55**; con IVA: $809.16.

## Análisis
- Si el mercado paga $780 con IVA, el margen real con 10 % de comisión de canal queda en torno al 32 %.
- Riesgo principal: el arancel (país sin tratado). Con 35 %, el costo por pieza sube a ≈ $507.
- Alternativa legal: proveedor con origen real en un país con tratado (lección 12.2).
@legal
Ley Aduanera, LIGIE (decreto de 2026), Ley Federal de Derechos (art. 49), Ley del IVA (art. 27), RGCE (regla 1.8.3), NOM aplicables (Anexo 2.4.1).
@verif iva dtaMillar prevalidacion aranceles2026 igiEjemplo tcEjemplo
@ej
**Comprueba en el simulador.** Pulsa «Cargar caso 26.1» en S1: valor en aduana $714,386.75, contribuciones $287,019.11, costo por pieza $453.41.
@herr S1
@prac
Antes de repetir este caso con tus datos, consulta en SNICE el arancel vigente de tu fracción y si aparece en el decreto de 2026.
@err
- Olvidar el seguro en el valor en aduana.
- Importar sin el certificado NOM del modelo.
- Fijar el precio con sobreprecio en lugar de margen.
@act
Recalcula el caso con un tipo de cambio de 19.50 (todo lo demás igual). ¿Cuál es el nuevo valor en aduana y el nuevo IGI?
@sol
Valor en aduana: 38,615.50 × 19.50 = $753,002.25. IGI (20 %): $150,600.45.
@quiz
?n ¿Cuál es el valor en aduana en pesos del caso? | 714386.75 | 0.05 | MXN
> 38,615.50 USD × 18.50.
?n ¿Cuánto IVA se paga en el pedimento? | 138076.67 | 0.05 | MXN
> 16 % de 862,979.19.
?n ¿Cuál es el costo real por pieza? | 453.41 | 0.2 | MXN
> 906,829.19 / 2,000.
? ¿Qué NOM son probables para las licuadoras?
* Seguridad eléctrica e información comercial de electrónicos
- Etiquetado de alimentos
- Telecomunicaciones únicamente
> Con certificado del modelo.
?f En este caso el IVA forma parte del costo real por pieza.
> Es acreditable.
@res
- Valor en aduana $714,386.75; contribuciones $287,019.11.
- Costo real $453.41 por pieza; precio con margen de 35 %: $697.55 sin IVA.
- Requiere padrón, agente, NOM de seguridad e información comercial.
- El arancel es el riesgo principal.
- Compara con alternativas legales de origen.
@glos caso 26.1; costo por pieza
`);

C("26.2", `
@sit Ramiro compra 340 juegos de balatas a un distribuidor de Houston, fabricados en Texas, con entrega DAP Laredo, Texas. Las lleva a Monterrey en camión.
@obj
- Resolver una importación terrestre con preferencia T-MEC.
- Calcular contribuciones con IGI preferencial.
- Verificar el origen y los documentos.
@exp
## Datos (ejemplo estimado)
| Dato | Valor |
|---|---|
| Mercancía | 340 juegos de balatas = 8,500 USD, DAP Laredo, Texas |
| Origen | Fabricadas en Texas, originarias del T-MEC (con certificación) |
| Flete hasta la frontera | Incluido en el precio DAP |
| Tipo de cambio | 18.50 (ficticio) |
| IGI | 0 % por T-MEC (supuesto) |
| DTA | Trato especial para originarias del T-MEC (en el caso, $0; verifica) |
| IVA | 16 % |
| Prevalidación | $350 |
| Gastos | Agente $3,500; patio y transfer $1,800; flete a Monterrey $4,500 |

## Cálculo
1. Valor en aduana: 8,500 USD × 18.50 = **$157,250**.
2. IGI: $0. DTA: $0 (supuesto de trato especial).
3. IVA: 16 % × $157,250 = **$25,160**.
4. Contribuciones con prevalidación: **$25,510**.
5. Gastos: $9,800.
6. Costo real (sin IVA acreditable): $157,250 + $350 + $9,800 = **$167,400** → **≈ $492.35 por juego**.

## Documentos clave
- Factura con descripción completa e Incoterm DAP.
- **Certificación de origen T-MEC** con los elementos mínimos.
- Pedimento pagado antes del cruce; documento de operación para el despacho.
- Carta Porte del transportista mexicano.

## Riesgos
- Si las balatas no fueran originarias, perdería la preferencia y podría aplicar un arancel general (y posibles aumentos de 2026).
- Conservar la certificación y el soporte del productor para verificaciones.
@legal
T-MEC (capítulos 4 y 5), Ley Federal de Derechos (art. 49), Ley del IVA, Ley Aduanera (despacho terrestre), RGCE 2026.
@verif dtaTmec iva prevalidacion tmec tcEjemplo
@ej
**Comprueba en el simulador.** Pulsa «Cargar caso 26.2»: valor en aduana $157,250, IVA $25,160, contribuciones $25,510.
@herr S1
@prac
Pide al distribuidor el país de fabricación de cada producto antes de declarar la preferencia.
@err
- Pedir T-MEC para productos fabricados fuera de la región.
- Mandar la certificación después del cruce.
- Olvidar la Carta Porte.
@act
Si las balatas fueran de Asia (no originarias) con un IGI de 15 % y DTA de 8 al millar, ¿cuánto pagaría de IGI y DTA?
@sol
IGI: 15 % × $157,250 = $23,587.50. DTA: $1,258. Además, el IVA subiría por la base mayor.
@quiz
?n ¿Cuál es el valor en aduana del caso? | 157250 | 0.05 | MXN
> 8,500 × 18.50.
?n ¿Cuánto IVA se paga? | 25160 | 0.05 | MXN
> 16 % de 157,250.
?v La preferencia T-MEC requiere certificación de origen con elementos mínimos.
> Y mercancía originaria.
? ¿Qué pasa si las balatas no son originarias?
* Se pierde la preferencia y aplica el arancel general
- Nada
- Se exenta el IVA
> Revisa el origen.
?f Con T-MEC no se paga IVA.
> El IVA se paga igual.
@res
- Valor en aduana $157,250; IVA $25,160; contribuciones $25,510.
- IGI 0 % con T-MEC y certificación válida.
- Pedimento pagado antes del cruce y Carta Porte.
- El origen real es la clave.
- Conserva el soporte para verificaciones.
@glos caso 26.2; T-MEC
`);

C("26.3", `
@sit La amiga de Sofía quiere importar 3,000 playeras de algodón de China para su tienda en línea, consolidado a Manzanillo.
@obj
- Resolver una importación textil con aranceles 2026 y regulaciones del sector.
- Identificar padrón sectorial, NOM y precios estimados.
- Calcular el costo y evaluar la viabilidad.
@exp
## Datos (ejemplo estimado)
| Dato | Valor |
|---|---|
| Producto | Playera de algodón, tejido de punto (partida 61.09) |
| Cantidad y precio | 3,000 × 3.20 USD = 9,600 USD FOB |
| Flete consolidado | 900 USD; seguro 0.3 % |
| Tipo de cambio | 18.50 (ficticio) |
| IGI | 35 % (ficticio; el sector textil tiene fracciones aumentadas en 2026) |
| DTA | 8 al millar |
| Gastos | Agente $4,000; terminal y desconsolidación $3,500; flete nacional $6,000 |

## Requisitos
- **Padrón de sectores específicos** (textil y confección), si la fracción está en el Anexo 10.
- **NOM de etiquetado de textiles**: composición, cuidado, talla, origen, importador, en etiqueta cosida.
- Revisar **precios estimados** y posibles cuotas compensatorias.

## Cálculo
1. Seguro: 31.50 USD. Valor en aduana: 10,531.50 USD × 18.50 = **$194,832.75**.
2. IGI 35 %: **$68,191.46**. DTA: **$1,558.66**.
3. IVA: 16 % × $264,582.87 = **$42,333.26**.
4. Contribuciones con prevalidación: **$112,433.38**.
5. Costo real (sin IVA): **$278,432.87** → **$92.81 por playera**.
6. Precio sin IVA con margen de 40 %: **$154.68**; con IVA: $179.43.

## Análisis
- El IGI representa casi una cuarta parte del costo real.
- Si el mercado vende playeras similares a $149 con IVA, no hay margen suficiente.
- Opciones: proveedor con tratado y origen real (por ejemplo, de la región del T-MEC o de otro socio que cumpla la estricta regla textil), diferenciación (diseño propio) o descartar.
@legal
Decreto de aranceles (DOF 29/12/2025). RGCE, Anexo 10 (sector textil). NOM de información comercial de textiles. Ley Aduanera (precios estimados y garantías).
@verif aranceles2026 sectores iva dtaMillar prevalidacion
@ej
**Verificación en el simulador.** Captura los datos en S1 (mercancía 9,600, flete 900, seguro 0.3 %, IGI 35 %, honorarios 4,000, maniobras 3,500, flete nacional 6,000, 3,000 piezas, margen 40 %) y obtén ≈ $92.81 por pieza.
@herr S1
@prac
En textiles, revisa el arancel vigente, el padrón sectorial y los precios estimados antes de cotizar: son tres frenos frecuentes.
@err
- Importar textiles sin padrón sectorial.
- Etiquetas sin composición o no cosidas.
- Calcular con aranceles anteriores a 2026.
@act
Recalcula el IGI si la tasa fuera de 25 % en lugar de 35 %.
@sol
25 % × $194,832.75 = $48,708.19 (≈ $19,483 menos; el costo por pieza bajaría ≈ $6.49).
@quiz
?n ¿Cuál es el valor en aduana del caso? | 194832.75 | 0.05 | MXN
> 10,531.50 × 18.50.
?n ¿Cuánto es el IGI a 35 %? | 68191.46 | 0.05 | MXN
> 35 % de 194,832.75.
? ¿Qué padrón puede requerirse para textiles?
* El padrón de sectores específicos (textil y confección)
- Ninguno
- Solo el de alcohol
> Si la fracción está en el Anexo 10.
?v La etiqueta de textiles debe indicar la composición de fibras.
> Además de cuidado, talla, origen e importador.
?f Los textiles chinos no se vieron afectados por los aranceles de 2026.
> El sector textil tiene fracciones aumentadas.
@res
- Valor en aduana $194,832.75; IGI $68,191.46; contribuciones $112,433.38.
- Costo real $92.81 por playera.
- Requiere padrón sectorial, NOM textil y revisión de precios estimados.
- El arancel 2026 puede eliminar el margen.
- Busca origen real con tratado o diferenciación.
@glos caso 26.3; sector textil
`);

C("26.4", `
@sit Sofía importa 2,000 cremas faciales de Corea del Sur. Es su primer producto regulado por COFEPRIS.
@obj
- Resolver una importación de cosméticos de un país sin tratado.
- Integrar requisitos sanitarios y de etiquetado en el plan.
- Calcular el costo incluyendo cumplimiento.
@exp
## Datos (ejemplo estimado)
| Dato | Valor |
|---|---|
| Producto | Crema facial humectante (partida 33.04) |
| Cantidad y precio | 2,000 × 6 USD = 12,000 USD, FOB Busan |
| Flete | 1,100 USD; seguro 0.4 % |
| Tipo de cambio | 18.50 (ficticio) |
| IGI | 15 % (ficticio; Corea del Sur sin tratado; verifica el decreto de 2026) |
| DTA | 8 al millar |
| Gastos | Agente $4,500; terminal $3,500; flete nacional $7,000; cumplimiento sanitario y etiquetado $12,000 |

## Requisitos
- **Aviso de funcionamiento** ante COFEPRIS.
- **Ingredientes** permitidos en México (revisión de la fórmula).
- **Etiquetado sanitario** en español.
- Revisar en la fracción si se requiere algún permiso sanitario de importación.
- Si el producto declara efectos terapéuticos, podría considerarse medicamento: evitarlo.

## Cálculo
1. Seguro: 52.40 USD. Valor en aduana: 13,152.40 USD × 18.50 = **$243,319.40**.
2. IGI 15 %: **$36,497.91**. DTA: **$1,946.56**.
3. IVA: 16 % × $281,763.87 = **$45,082.22**.
4. Contribuciones con prevalidación: **$83,876.69**.
5. Gastos (incluido cumplimiento): $27,000.
6. Costo real: **$309,113.87** → **$154.56 por crema**.
7. Precio sin IVA con margen de 45 %: **$281.02**.

## Análisis
- El cumplimiento sanitario y de etiquetado añade ≈ $6 por pieza.
- Si el producto se vende a $399 con IVA, el margen es adecuado.
- Riesgo: cambios en el arancel por ser país sin tratado.
@legal
Ley General de Salud y su reglamento de productos y servicios; requisitos de COFEPRIS; decreto de aranceles 2026; Ley Federal de Derechos; Ley del IVA.
@verif aranceles2026 iva dtaMillar prevalidacion
@herr S1
@ej
**Verificación en el simulador.** Captura mercancía 12,000, flete 1,100, seguro 0.4 %, IGI 15 %, honorarios 4,500, maniobras 3,500, flete nacional 7,000, otros gastos 12,000, 2,000 piezas, margen 45 %: costo ≈ $154.56 por pieza.
@prac
Pide al proveedor la lista completa de ingredientes antes de pagar: un ingrediente no permitido detiene todo.
@err
- Olvidar el aviso de funcionamiento.
- Ingredientes no permitidos.
- Anunciar efectos terapéuticos.
@act
¿Cuánto representa el cumplimiento sanitario y de etiquetado por pieza?
@sol
$12,000 / 2,000 = $6 por crema.
@quiz
?n ¿Cuál es el valor en aduana del caso? | 243319.4 | 0.05 | MXN
> 13,152.40 × 18.50.
?n ¿Cuál es el costo real por pieza? | 154.56 | 0.2 | MXN
> 309,113.87 / 2,000.
? ¿Qué trámite de COFEPRIS es típico para importar y vender cosméticos?
* Aviso de funcionamiento
- Registro de marca
- Padrón sectorial de armas
> Además del etiquetado sanitario.
?v Corea del Sur no tiene tratado de libre comercio con México.
> Aplica el arancel general.
?f Una crema que anuncia efectos terapéuticos se regula siempre como cosmético.
> Podría considerarse medicamento.
@res
- Valor en aduana $243,319.40; contribuciones $83,876.69.
- Costo real $154.56 por crema, incluido cumplimiento.
- COFEPRIS: aviso de funcionamiento, ingredientes y etiquetado.
- Evita declarar efectos terapéuticos.
- Riesgo arancelario por país sin tratado.
@glos caso 26.4; cosméticos
`);

C("26.5", `
@sit Sofía importa 1,000 botellas de aceite de oliva virgen extra de un productor de Jaén, CIF Veracruz, con preferencia del tratado con la UE.
@obj
- Resolver una importación de alimentos con preferencia arancelaria europea.
- Aplicar el tratamiento de IVA de alimentos y la cuota fija del DTA.
- Integrar requisitos sanitarios y de etiquetado.
@exp
## Datos (ejemplo estimado)
| Dato | Valor |
|---|---|
| Producto | Aceite de oliva virgen extra, botella de 750 ml (partida 15.09) |
| Precio | 1,000 × 7 EUR = 7,000 EUR, CIF Veracruz |
| Equivalencia | 1 EUR = 1.08 USD → 7,560 USD (ficticio) |
| Tipo de cambio | 18.50 (ficticio) |
| IGI | 0 % con preferencia del TLCUEM y prueba de origen (supuesto) |
| DTA | Cuota fija por trato preferencial (≈ $461.61; verifica) |
| IVA | Alimentos con tasa 0 % en su venta: la importación puede no causar IVA (verifica el caso) |
| Gastos | Agente $3,800; terminal $4,200; flete a Guadalajara $9,000; etiquetado y cumplimiento $6,000 |

## Requisitos
- **Prueba de origen** (declaración en factura de exportador autorizado o EUR.1).
- **COFEPRIS** (aviso de funcionamiento) y **NOM-051** (etiqueta en español, información nutrimental, sellos si aplican).
- Requisitos de **SENASICA** si los indica la hoja de requisitos para el producto.

## Cálculo
1. Valor en aduana: 7,560 USD × 18.50 = **$139,860** (CIF: flete y seguro incluidos).
2. IGI: $0. DTA: **$461.61**. IVA: $0 (supuesto de tasa 0 en la enajenación).
3. Contribuciones con prevalidación: **$811.61**.
4. Gastos: $23,000.
5. Costo real: **$163,671.61** → **$163.67 por botella**.
6. Precio sin IVA con margen de 40 %: **$272.78** (alimento con tasa 0 en su venta).

## Análisis
- La preferencia arancelaria y el tratamiento de IVA reducen mucho las contribuciones.
- El costo lo dominan la mercancía y la logística.
- Vigilar la entrada en vigor del Acuerdo Global Modernizado.
@legal
TLCUEM (Decisión 2/2000) y Acuerdo Global Modernizado (pendiente); Ley Federal de Derechos (art. 49, cuota fija); Ley del IVA (arts. 2-A y 25); NOM-051; Ley General de Salud.
@verif agm dtaCuota iva
@herr S1
@ej
**Verificación en el simulador.** Mercancía 7,560 USD, flete 0, IGI 0 %, DTA cuota fija 461.61, IVA 0 %, honorarios 3,800, maniobras 4,200, flete nacional 9,000, otros 6,000, 1,000 piezas, margen 40 %: ≈ $163.67 por botella.
@prac
Confirma con tu contador el tratamiento de IVA de tu alimento antes de calcular: no todos los alimentos tienen tasa 0.
@err
- Pedir la preferencia sin prueba de origen.
- Suponer IVA 0 sin verificar el producto.
- Olvidar la NOM-051.
@act
Si no se aplicara la preferencia y el IGI fuera de 20 %, ¿cuánto pagaría de IGI y de DTA (8 al millar)?
@sol
IGI: $27,972. DTA: $1,118.88 (en lugar de la cuota fija).
@quiz
?n ¿Cuál es el valor en aduana del caso? | 139860 | 0.05 | MXN
> 7,560 × 18.50.
? ¿Por qué el DTA es una cuota fija en este caso?
* Porque se aplica trato preferencial de un tratado
- Porque el aceite es líquido
- Porque viene en barco
> Art. 49 de la Ley Federal de Derechos.
?v Algunos alimentos con tasa 0 % en su venta no causan IVA al importarse.
> Verifica el producto.
? ¿Qué prueba de origen aplica con el TLCUEM vigente?
* Declaración en factura de exportador autorizado o EUR.1
- Certificado ALADI
- Carta Porte
> Mientras no entre el nuevo acuerdo.
?f El aceite de oliva no requiere etiqueta conforme a la NOM-051.
> Es un alimento preenvasado.
@res
- Valor en aduana $139,860; contribuciones $811.61 en el supuesto.
- IGI 0 % con preferencia y DTA de cuota fija.
- IVA 0 en el supuesto de tasa 0 (verifica).
- Requiere prueba de origen, COFEPRIS y NOM-051.
- Costo real $163.67 por botella.
@glos caso 26.5; tasa 0 de IVA
`);

C("26.6", `
@sit Ramiro quiere probar 50 audífonos inalámbricos de China para revender. ¿Paquetería o importación formal?
@obj
- Comparar mensajería con tasa global contra importación formal.
- Considerar regulaciones (NOM y homologación) en ambos casos.
- Decidir con números y con cumplimiento.
@exp
## Datos (ejemplo estimado)
| Dato | Valor |
|---|---|
| Mercancía | 50 × 24 USD = 1,200 USD |
| Envío | 150 USD |
| Tipo de cambio | 18.50 (ficticio) |
| Tasa global de paquetería | 33.5 % (país sin tratado) |
| Importación formal | IGI 15 % (ficticio), DTA 8 al millar, IVA 16 %, gastos fijos $7,500 |

## Cálculo
**Paquetería:** (1,200 + 150) × 18.50 = $24,975 × 33.5 % = **$8,366.63**.
**Formal:** IGI $3,746.25 + DTA $199.80 + IVA $4,627.37 + gastos $7,500 = **$16,073.42**.

## Lectura
- En este monto, la paquetería es más barata, aunque el IVA de la formal sería acreditable (si eres contribuyente, el costo real formal baja a ≈ $11,446).
- **Pero:** los audífonos inalámbricos requieren **homologación** y **NOM** de seguridad e información comercial para venderse. La paquetería no te exime.
- Para un volumen comercial recurrente, la importación formal con certificaciones resueltas es el camino.

## Decisión de Ramiro
Trae 3 piezas por paquetería como **muestras** para evaluar calidad y certificar el modelo; si el producto funciona, importa formalmente 500 piezas con certificaciones.
@legal
RGCE 2026, regla 3.7.35 (mensajería y paquetería). NOM de telecomunicaciones y seguridad (Anexo 2.4.1) y homologación. Ley del IVA (acreditamiento).
@verif tasaGlobalSinTratado limitePaqueteria anexoNom iva dtaMillar
@herr C13
@ej
**Comprueba en C13.** Con los datos precargados (1,200 USD, envío 150, tasa 33.5 %, IGI 15 %, gastos $7,500) obtienes paquetería ≈ $8,366.63 y formal ≈ $16,073.42.
@prac
Usa la paquetería para muestras; para vender, resuelve primero las NOM y la homologación.
@err
- Revender sin homologación.
- Dividir envíos para quedar bajo el límite.
- Comparar sin considerar el IVA acreditable.
@act
Si el envío fuera de 5,000 USD de mercancía y 400 USD de envío, ¿podría usarse el despacho simplificado con el límite reportado de 2,500 USD?
@sol
No: excede el límite por envío reportado. Habría que hacer importación formal (y no conviene dividir el envío para evadir el límite).
@quiz
?n ¿Cuánto se paga por paquetería con tasa global de 33.5 %? | 8366.63 | 0.1 | MXN
> 24,975 × 0.335.
?n ¿Cuál es el total de la importación formal (contribuciones y gastos)? | 16073.42 | 0.1 | MXN
> 3,746.25 + 199.80 + 4,627.37 + 7,500.
?v La paquetería no exime de NOM ni de homologación para vender.
> Las regulaciones aplican al comercializar.
? ¿Qué es lo más sensato para probar el producto?
* Traer pocas muestras por paquetería y certificar el modelo
- Traer 5,000 piezas por paquetería
- Dividir envíos
> Luego importar formalmente.
?f Dividir un envío grande en varios pequeños para evitar el límite es una práctica correcta.
> Puede considerarse indebida.
@res
- Paquetería ≈ $8,366.63; formal ≈ $16,073.42 en este monto.
- El IVA acreditable mejora la formal para contribuyentes.
- NOM y homologación aplican en ambos casos para vender.
- Paquetería para muestras; formal para volumen.
- No dividas envíos.
@glos caso 26.6; tasa global
`);

C("26.7", `
@sit Un taller de Ramiro compra una máquina usada (un torno) a una empresa de Hamburgo por 28,000 euros, FCA Hamburgo.
@obj
- Resolver una importación de maquinaria usada desde Europa.
- Integrar permiso previo, origen y valoración.
- Calcular contribuciones con cuota fija de DTA.
@exp
## Datos (ejemplo estimado)
| Dato | Valor |
|---|---|
| Mercancía | Torno usado, 28,000 EUR, FCA Hamburgo |
| Equivalencia | 1 EUR = 1.08 USD → 30,240 USD (ficticio) |
| Flete marítimo hasta Veracruz | 2,800 USD; seguro 0.4 % |
| Tipo de cambio | 18.50 (ficticio) |
| IGI | 0 % por trato preferencial del TLCUEM, si es originario de la UE con prueba de origen (supuesto) |
| DTA | Cuota fija (≈ $461.61; verifica) |
| IVA | 16 % |
| Gastos | Agente $7,500; maniobras y grúa $8,000; flete especial a Monterrey $15,000 |

## Requisitos
- **Permiso previo** de la Secretaría de Economía si la fracción de maquinaria usada lo exige (lección 16.2).
- **Prueba de origen** de la UE (si fue fabricado en la UE) o arancel general.
- Fotos, ficha técnica, año de fabricación, factura de compra.
- Revisar requisitos técnicos o NOM aplicables al equipo.

## Cálculo
1. Seguro: 132.16 USD. Valor en aduana: 33,172.16 USD × 18.50 = **$613,684.96**.
2. IGI: $0 (supuesto). DTA: **$461.61**.
3. IVA: 16 % × $614,146.57 = **$98,263.45**.
4. Contribuciones con prevalidación: **$99,075.06**.
5. Gastos: $30,500.
6. Costo real (sin IVA acreditable): **$644,996.57**.

## Análisis
- El permiso previo es la condición crítica: tramitarlo antes de embarcar.
- Si el torno no fuera originario de la UE (por ejemplo, fabricado en otro país), aplicaría el arancel general.
@legal
Ley de Comercio Exterior y acuerdo de la SE sobre permisos previos para mercancía usada; TLCUEM; Ley Federal de Derechos (art. 49); Ley del IVA.
@verif dtaCuota iva agm prevalidacion
@herr S1
@ej
**Verificación en el simulador.** Mercancía 30,240, flete 2,800, seguro 0.4 %, IGI 0 %, DTA cuota fija, honorarios 7,500, maniobras 8,000, flete nacional 15,000, 1 pieza: costo real ≈ $644,996.57.
@prac
Con maquinaria usada, pide al vendedor una inspección o video del equipo funcionando y documentos de su año de fabricación y origen.
@err
- Embarcar sin permiso previo.
- Suponer que todo lo que se compra en Alemania es originario de la UE.
- No considerar maniobras especiales (grúa) y flete sobredimensionado.
@act
Si el torno no fuera originario y el IGI general fuera 10 % con DTA de 8 al millar, ¿cuánto pagaría de IGI y DTA?
@sol
IGI: $61,368.50. DTA: $4,909.48.
@quiz
?n ¿Cuál es el valor en aduana del caso? | 613684.96 | 0.05 | MXN
> 33,172.16 × 18.50.
? ¿Qué requisito es crítico en maquinaria usada?
* El permiso previo de la Secretaría de Economía (si la fracción lo exige)
- La NOM-051
- El padrón de alcohol
> Tramítalo antes de embarcar.
?v Con FCA Hamburgo hay que sumar el flete y el seguro hasta el lugar de entrada.
> El precio FCA no los incluye.
? ¿Por qué el DTA es de cuota fija en el supuesto del caso?
* Por el trato preferencial del tratado con la UE
- Por ser usada
- Por pesar mucho
> Con prueba de origen.
?f Toda máquina comprada en Alemania es originaria de la UE.
> Depende de dónde se fabricó.
@res
- Valor en aduana $613,684.96; contribuciones $99,075.06 en el supuesto.
- Permiso previo y prueba de origen son críticos.
- Con FCA se suman flete y seguro.
- Maniobras y flete especial elevan los gastos.
- Verifica año, origen y funcionamiento del equipo.
@glos caso 26.7; maquinaria usada
`);

C("26.8", `
@sit Sofía quiere importar 200 kg de semillas de hortalizas de Países Bajos para un vivero cliente. Le advierten que «SENASICA manda en este caso».
@obj
- Resolver una importación de semillas con requisitos fitosanitarios.
- Ordenar los trámites antes del embarque.
- Calcular el valor en aduana y considerar el tratamiento de impuestos.
@exp
## Datos (ejemplo estimado)
| Dato | Valor |
|---|---|
| Mercancía | 200 kg de semillas de hortalizas, 4,000 USD |
| Transporte | Aéreo a la Ciudad de México: 600 USD; seguro 0.5 % |
| Tipo de cambio | 18.50 (ficticio) |
| IGI | 0 % (supuesto; verifica la fracción y el tratado) |
| DTA | Cuota fija por trato preferencial (≈ $461.61; verifica) |
| IVA | Depende del tratamiento fiscal de las semillas: verifica con tu contador |

## Requisitos (los más importantes)
1. **Hoja de requisitos de SENASICA** para semillas de esa especie y país.
2. **Certificado fitosanitario internacional** del país de origen con las declaraciones adicionales que pida la hoja.
3. Posibles análisis de laboratorio o tratamientos.
4. **Inspección** de SENASICA en el aeropuerto antes del despacho.
5. Etiquetado y requisitos de calidad de semillas que apliquen.
6. Si la especie tuviera restricciones ambientales, SEMARNAT.

## Cálculo
1. Seguro: 23 USD. Valor en aduana: 4,623 USD × 18.50 = **$85,525.50**.
2. IGI: $0 (supuesto). DTA: **$461.61**.
3. IVA: según el tratamiento fiscal de las semillas (en el simulador puedes probar 0 % o 16 %).
4. Gastos: agente $3,500, almacenaje y manejo $2,500, flete nacional $2,000.

## Lección principal
En productos agrícolas, el éxito depende de **cumplir la hoja de requisitos** antes de embarcar: un certificado fitosanitario incorrecto puede causar el rechazo o la destrucción de la mercancía.
@legal
Ley Federal de Sanidad Vegetal y su reglamento; hojas de requisitos fitosanitarios de SENASICA; normas aplicables a semillas; Ley del IVA (tratamiento de semillas, a verificar).
@verif dtaCuota
@herr S1
@ej
**Orden de trámites de Sofía.**
1. Consulta la hoja de requisitos de SENASICA y la comparte con el proveedor.
2. El proveedor tramita el certificado fitosanitario con las declaraciones adicionales.
3. Su agente coordina la inspección en el aeropuerto.
4. Se despacha tras la liberación fitosanitaria.
@prac
Envía la hoja de requisitos de SENASICA al proveedor antes de que embarque y pide un borrador del certificado fitosanitario.
@err
- Embarcar sin certificado fitosanitario correcto.
- No revisar las declaraciones adicionales exigidas.
- Suponer el tratamiento de IVA sin verificar.
@act
Ordena los trámites para importar semillas.
@sol
Consultar la hoja de requisitos de SENASICA → certificado fitosanitario del país de origen → embarque → inspección de SENASICA en el punto de entrada → despacho aduanero.
@quiz
?n ¿Cuál es el valor en aduana del caso? | 85525.5 | 0.05 | MXN
> 4,623 × 18.50.
? ¿Qué autoridad es clave para importar semillas?
* SENASICA
- SEDENA
- IMPI
> Con su hoja de requisitos.
?o Ordena los trámites
~ Consultar la hoja de requisitos de SENASICA
~ Certificado fitosanitario del país de origen
~ Inspección de SENASICA en el punto de entrada
~ Despacho aduanero
> En ese orden.
?v Un certificado fitosanitario incorrecto puede causar el rechazo de la mercancía.
> Revisa las declaraciones adicionales.
?f Las semillas pueden importarse sin ningún requisito sanitario.
> Requieren requisitos fitosanitarios.
@res
- Valor en aduana $85,525.50; DTA de cuota fija en el supuesto.
- SENASICA: hoja de requisitos, certificado fitosanitario e inspección.
- Verifica el tratamiento de IVA de las semillas.
- Cumple antes de embarcar.
- Comparte la hoja con el proveedor.
@glos caso 26.8; certificado fitosanitario
`);

C("26.9", `
@sit En una revisión de gabinete, la autoridad determina que Marisol clasificó unas ollas eléctricas en una fracción con 10 % de arancel cuando correspondía una con 25 %. El valor en aduana total de las importaciones revisadas es de $600,000.
@obj
- Calcular las consecuencias económicas de un error de clasificación.
- Comparar autocorrección con detección por la autoridad.
- Definir acciones correctivas.
@exp
## Datos (ejemplo estimado)
| Dato | Valor |
|---|---|
| Valor en aduana revisado | $600,000 |
| IGI declarado | 10 % |
| IGI correcto | 25 % |
| Multa por omisión (supuesto) | 130 % de las contribuciones omitidas |

## Cálculo
1. IGI omitido: 15 % × $600,000 = **$90,000**.
2. IVA omitido por la base mayor: 16 % × $90,000 = **$14,400**.
3. Total omitido: **$104,400**, más actualización y recargos.
4. Multa (130 %): **$135,720**.
5. Total aproximado sin accesorios: **$240,120**.

## Si se hubiera autocorregido
Detectando el error y rectificando por iniciativa propia antes de la revisión, Marisol habría pagado las diferencias ($104,400) con actualización y recargos, y podría haber evitado o reducido la multa (cumplimiento espontáneo).

## Otras consecuencias posibles
- Si la fracción correcta exigía una NOM que no se cumplió, habría infracción por regulaciones.
- Riesgo para el padrón si las irregularidades son graves o reiteradas.
- El IVA pagado en la regularización puede ser acreditable conforme a las reglas (consulta a tu contador).

## Acciones correctivas
- Ficha técnica y clasificación documentada para cada producto.
- Revisión anual de fracciones.
- Consulta formal en casos dudosos.
@legal
Ley Aduanera, arts. 176, 178, 184 y 185; Código Fiscal de la Federación, arts. 17-A, 21 y 73.
@verif iva
@ej
**Comparación de escenarios.**
| Escenario | Costo aproximado |
|---|---|
| Autocorrección espontánea | $104,400 + accesorios |
| Detección por la autoridad | $240,120 + accesorios |
La diferencia de $135,720 es el precio de no revisar a tiempo.
@prac
Revisa cada año tus fracciones con tu agente y corrige de inmediato cualquier error que encuentres.
@err
- Esperar a que la autoridad lo descubra.
- Corregir solo hacia adelante.
- No revisar si la fracción correcta exigía regulaciones.
@act
Recalcula si el valor revisado fuera de $1,000,000 con las mismas tasas.
@sol
IGI omitido $150,000; IVA $24,000; total $174,000; multa 130 %: $226,200; total ≈ $400,200 más accesorios.
@quiz
?n Valor revisado $600,000; IGI declarado 10 % y correcto 25 %. ¿IGI omitido? | 90000 | 0.05 | MXN
> 15 % de 600,000.
?n ¿Multa de 130 % sobre $104,400? | 135720 | 0.05 | MXN
> 104,400 × 1.30.
?v La autocorrección espontánea puede evitar o reducir la multa.
> Cumpliendo sus condiciones.
? ¿Qué otra consecuencia puede tener el error de clasificación?
* Incumplir una NOM exigida por la fracción correcta
- Un descuento
- Ninguna
> Las regulaciones dependen de la fracción.
?f La diferencia entre autocorregirse y ser detectado es mínima.
> Puede ser de cientos de miles de pesos.
@res
- IGI omitido $90,000; IVA $14,400; total $104,400.
- Multa de 130 %: $135,720.
- Autocorregir evita o reduce la multa.
- Revisa regulaciones de la fracción correcta.
- Documenta y revisa fracciones cada año.
@glos caso 26.9; error de clasificación
`);

C("26.10", `
@sit Ramiro recibe una oferta de un «nuevo proveedor» de filtros en Texas: 40 % más barato, pago por adelantado a una cuenta personal, entrega «puerta a puerta sin trámites». Aplica todo lo aprendido.
@obj
- Aplicar el protocolo antifraude a un caso completo.
- Identificar señales de alerta y riesgos legales.
- Documentar la decisión.
@exp
## Señales detectadas
| Señal | Gravedad |
|---|---|
| Precio 40 % por debajo del mercado | Media-alta |
| Pago 100 % por adelantado | Media-alta |
| Cuenta personal | **Grave** |
| «Puerta a puerta sin trámites» (sin pedimento a su nombre) | **Grave** |
| Presión para decidir ese día | Media |
| Empresa sin registro verificable | Media |

## Riesgos
- **Fraude:** pagar y no recibir nada.
- **Contrabando o subvaluación:** la mercancía entraría sin pedimento a nombre de Ramiro o subvaluada.
- **Legal estancia:** tendría en su bodega mercancía sin documentos (delito equiparable).
- **Calidad:** filtros posiblemente falsificados que dañen motores de sus clientes.

## Protocolo aplicado
1. Busca el registro de la empresa: no existe.
2. Pide videollamada en el almacén: se niega.
3. Pide referencias: ninguna verificable.
4. El verificador C16 marca riesgo alto con dos señales graves.
5. Decisión: **no pagar**; reporta la oferta.

## Costo evitado (estimado)
Pedido propuesto: 6,000 USD × 18.50 = $111,000 que se habrían perdido, más el riesgo legal.
> El mejor ahorro de un importador es el fraude que no ocurrió.
@legal
Código Fiscal de la Federación, arts. 102 a 105 (contrabando y equiparables); Ley Aduanera, art. 146 (legal estancia); Código Penal (fraude).
@herr C16
@diag D17
@ej
**La hoja de decisión de Ramiro.**
- Proveedor: (nombre de la oferta).
- Señales graves: cuenta personal y «sin trámites».
- Verificador C16: riesgo alto.
- Decisión: no comprar; reportar.
- Fecha y firma.
@prac
Guarda las hojas de decisión de las ofertas rechazadas: si el mismo grupo vuelve con otro nombre, lo reconocerás.
@err
- Pagar «para probar» con un monto pequeño a un proveedor con señales graves.
- Aceptar «sin trámites».
- No reportar el intento de fraude.
@act
Marca en el verificador C16 las señales de este caso y anota el nivel de riesgo.
@sol
Precio muy bajo (3), cuenta personal (4), presión (2), 100 % de anticipo (3), sin registro (2), «todo incluido» sin pedimento (4): 18 puntos → riesgo alto.
@quiz
? ¿Cuántas señales graves basta encontrar para no pagar?
* Una
- Diez
- Ninguna, siempre se paga
> Una señal grave detiene el pago.
?n Pedido de 6,000 USD con tipo de cambio 18.50. ¿Cuánto dinero se habría arriesgado? | 111000 | 0.05 | MXN
> 6,000 × 18.50.
?v «Puerta a puerta sin trámites» suele implicar mercancía sin pedimento a tu nombre.
> Riesgo de contrabando.
? ¿Qué riesgo de calidad tienen filtros muy baratos de origen dudoso?
* Ser falsificados y dañar motores
- Ninguno
- Ser demasiado buenos
> Riesgo para tus clientes.
?f Pagar un monto pequeño «para probar» a un proveedor con señales graves es una buena idea.
> Con señales graves, no se paga.
@res
- Señales graves: cuenta personal y «sin trámites».
- Riesgos: fraude, contrabando, legal estancia y calidad.
- El protocolo y el verificador C16 llevan a no pagar.
- Documenta la decisión.
- Reporta el intento de fraude.
@glos caso 26.10; protocolo antifraude
`);
