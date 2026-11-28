// Módulo 12. De la compra a la entrega, por país.
C("12.1", `
@sit Marisol ya entiende cada pieza. Ahora quiere ver su importación desde China completa, de principio a fin, con tiempos, costos y documentos en una sola lección.
@obj
- Recorrer una importación desde China de la negociación a la bodega.
- Estimar tiempos y costos por etapa.
- Identificar los documentos y responsables en cada etapa.
@exp
## La ruta típica
Fábrica en Guangdong → puerto de Yantian (Shenzhen) → buque por el Pacífico → Manzanillo → despacho → camión a Guadalajara.

## Etapas, tiempos y documentos (estimados)
| Etapa | Tiempo | Documentos | Responsable |
|---|---|---|---|
| Cotización, muestras y negociación | 2 a 4 semanas | Cotización, factura proforma, muestras | Importador y proveedor |
| Contrato y anticipo (30 % típico) | Días | Orden de compra, transferencia | Importador |
| Certificación NOM en paralelo | 3 a 8 semanas | Reportes de prueba, certificado | Laboratorio y organismo de certificación |
| Producción | 3 a 6 semanas | Seguimiento semanal | Proveedor |
| Inspección previa al embarque | 2 a 5 días | Reporte de inspección | Empresa de inspección |
| Pago del saldo (70 %) | Días | Transferencia | Importador |
| Traslado al puerto y embarque | 5 a 10 días | Factura, lista de empaque, BL | Proveedor y agente de carga |
| Navegación | 20 a 30 días | Seguimiento del buque | Naviera |
| Arribo, previo, pedimento, modulación | 3 a 7 días | Pedimento, MVE, acuse de valor, NOM | Agente aduanal |
| Traslado a Guadalajara | 1 día | Carta Porte | Transportista |

## Costos típicos (ejemplo del caso 26.1)
| Concepto | Monto estimado |
|---|---|
| Mercancía | 36,000 USD |
| Flete y seguro | 2,615.50 USD |
| Contribuciones (IGI 20 % ficticio, DTA, IVA, prevalidación) | $287,019.11 |
| Gastos en México (agente, terminal, flete nacional) | $43,500 |
| Costo real por pieza | ≈ $453 |

## Puntos críticos en China
- **Verificar al proveedor** (módulo 20): fábricas reales, licencias, referencias.
- **Especificaciones por escrito**: voltaje 127 V y clavija para México, etiqueta en español, manual en español.
- **Etiquetado y NOM** resueltos antes de producir.
- **Pagos** solo a cuentas de la empresa; confirma por teléfono cualquier cambio.
- **Año Nuevo chino** y temporada alta de fletes.
- **Aranceles 2026**: China no tiene tratado con México; revisa la tasa vigente.
> Una importación desde China bien planeada toma de 2 a 3 meses; la mitad del trabajo ocurre antes de producir.
@legal
Aplica todo el marco: Ley Aduanera, LIGIE (aranceles 2026), Ley del IVA, Ley Federal de Derechos, NOM aplicables y RGCE 2026.
@verif aranceles2026 iva dtaMillar prevalidacion
@diag D12
@ej
**El calendario real de Marisol.**
1. 1 de junio: muestras aprobadas; orden de compra y anticipo.
2. 5 de junio: inicia certificación NOM con un modelo de muestra.
3. 10 de julio: producción terminada; inspección aprobada; paga el saldo.
4. 18 de julio: zarpa el buque. 14 de agosto: llega a Manzanillo.
5. 19 de agosto: liberado (rojo con reconocimiento sin incidencias). 20 de agosto: en su bodega.
Total: 81 días.
@prac
Haz una hoja de seguimiento con estas etapas y fechas compromiso; compártela con tu proveedor, tu agente de carga y tu agente aduanal.
@err
- No especificar voltaje y clavija mexicanos.
- Producir antes de resolver la NOM.
- Pagar el saldo sin inspección.
@act
Haz tu propio calendario de una importación desde China con fecha de venta deseada en 100 días. ¿Es viable sin pagar flete aéreo?
@sol
Con 80 a 90 días típicos, 100 días es viable pero justo: necesitas producto con certificación NOM resuelta y un colchón mínimo. Si la NOM no está lista, conviene enviar una parte por avión o mover la fecha de venta.
@quiz
? ¿Cuánto suele tardar una importación desde China por barco, del pedido a la bodega?
* De 2 a 3 meses
- Una semana
- Un año
> Incluye producción, navegación y despacho.
? ¿Qué especificación técnica es crítica para aparatos eléctricos que se venderán en México?
- El color de la caja
* Voltaje de 127 V y clavija mexicana
- El idioma del proveedor
> Además de la NOM de seguridad.
?v La certificación NOM puede tramitarse en paralelo con la negociación y la producción.
> Así no retrasa el embarque.
? ¿Cuándo conviene pagar el saldo al proveedor?
- Antes de la producción
* Después de una inspección aprobada
- Nunca
> La inspección protege tu dinero.
?f China tiene tratado de libre comercio con México.
> No lo tiene; aplica el arancel general.
@res
- La ruta típica es fábrica, Yantian, Manzanillo, Guadalajara.
- Toma de 2 a 3 meses en total.
- NOM, especificaciones, inspección y pagos seguros son críticos.
- China no tiene tratado: revisa los aranceles 2026.
- Lleva una hoja de seguimiento compartida.
@glos factura proforma; inspección previa al embarque; anticipo
`);

C("12.2", `
@sit Con los aranceles de 2026, el costo de las licuadoras de Marisol subió. Un «asesor» le propone mandar la mercancía a Vietnam, reetiquetarla y traerla «como vietnamita». ¿Qué opciones son legales?
@obj
- Analizar el impacto de los aranceles 2026 en compras a China.
- Distinguir estrategias legales de prácticas ilegales.
- Evaluar alternativas: otro origen, programas de fomento y ajustes de negocio.
@exp
## El problema
Desde el 1 de enero de 2026, muchas fracciones pagan aranceles de 25 % a 35 % (y hasta 50 % en algunas) si la mercancía es originaria de un país sin tratado, como China. En productos de margen bajo, esto puede eliminar la utilidad.

## Lo que es ilegal
- **Triangulación de origen:** mandar mercancía china a otro país solo para reetiquetarla o reempacarla y declararla con otro origen. Para que sea originaria de otro país, debe cumplir la **regla de origen** del tratado (transformación sustancial), no un simple reetiquetado.
- **Subvaluar** para compensar el arancel.
- **Clasificar** en una fracción con menor arancel que no corresponde.
- **Dividir** la mercancía en paquetes para usar otros regímenes indebidamente.
Todas implican multas, embargo, pérdida del padrón y posible responsabilidad penal.

## Lo que es legal
| Estrategia | Cuándo funciona |
|---|---|
| **Proveedor en un país con tratado** cuya mercancía sea **originaria** | Vietnam o Malasia (CPTPP), Japón, la UE, EE. UU., entre otros, con prueba de origen válida |
| **PROSEC** | Si eres empresa productora registrada y el insumo se usa en tu producción |
| **IMMEX** | Si transformas y exportas |
| **Rediseño del producto o cambio de fracción por cambio real del producto** | Si el producto realmente es distinto, con clasificación correcta |
| **Ajustar precio, margen o canal** | Absorber parte, subir precio o vender por canales con mejor margen |
| **Comprar a un importador nacional** | Si su volumen le da mejores condiciones |
| **Proveedores con producción en México** | Sustituir la importación |

## Cuidado con «otro origen»
Si compras a un proveedor vietnamita, verifica que la mercancía **realmente** se fabrique ahí y cumpla la regla de origen del CPTPP: pide información del proceso y de los insumos. Si la autoridad verifica y resulta que solo se reetiquetó mercancía china, perderás la preferencia y habrá sanciones.
> Ante un arancel alto, la respuesta legal es cambiar de verdad (proveedor, producto o modelo de negocio), no cambiar la etiqueta.
@legal
Decreto que modifica la TIGIE (DOF 29/12/2025). Tratados y reglas de origen respectivos. Código Fiscal de la Federación, arts. 102 a 105 (contrabando y equiparables) y Ley Aduanera, arts. 176 a 185.
@verif aranceles2026
@ej
**Marisol evalúa (estimado).**
1. China: arancel 35 % (supuesto); costo real por pieza ≈ $507.
2. Fábrica en Vietnam con producción real, mercancía originaria del CPTPP: precio 19.50 USD, arancel preferencial 0 % (supuesto); costo por pieza ≈ $410.
3. Verifica la fábrica (videollamada, auditoría) y pide la certificación de origen con soporte del proceso.
4. Decide hacer un pedido piloto con Vietnam y mantener a China para otros modelos.
@herr S1
@prac
Antes de cambiar de país, compara en el simulador el costo total con el arancel preferencial y pide al nuevo proveedor información verificable de su producción.
@err
- Aceptar propuestas de reetiquetado en terceros países.
- Cambiar a un país con tratado sin verificar que la mercancía sea originaria.
- Subir el precio de venta sin analizar a la competencia.
@act
Clasifica como legal o ilegal: (a) reetiquetar en Panamá mercancía china como panameña; (b) comprar a una fábrica real en Malasia mercancía originaria con certificación; (c) declarar menor valor para compensar el arancel; (d) usar PROSEC como empresa productora para insumos.
@sol
(a) Ilegal. (b) Legal. (c) Ilegal. (d) Legal, si cumples los requisitos del programa.
@quiz
? ¿Qué es la triangulación de origen?
* Hacer pasar mercancía por otro país para declararla con un origen que no tiene
- Comprar a tres proveedores
- Un tipo de contenedor
> Es ilegal.
?v Para que una mercancía sea originaria de un país con tratado, debe cumplir la regla de origen, no solo llevar su etiqueta.
> Se requiere transformación conforme al tratado.
? ¿Cuál es una estrategia legal ante el arancel a China?
- Subvaluar
* Cambiar a un proveedor de un país con tratado cuya mercancía sea originaria
- Clasificar en otra fracción más barata
> Con prueba de origen válida.
? PROSEC sirve para…
* Empresas productoras registradas que importan insumos para su producción
- Cualquier persona que revenda
- Evitar el IVA
> No es para reventa.
?f Si el proveedor vietnamita emite una certificación, nunca habrá problema aunque la mercancía sea china.
> En una verificación se perdería la preferencia con sanciones.
@res
- Los aranceles 2026 encarecen mucho a China.
- Triangular, subvaluar o clasificar mal es ilegal.
- Opciones legales: origen real con tratado, PROSEC, IMMEX, rediseño, ajustes de negocio.
- Verifica que el nuevo origen sea real.
- Compara escenarios en el simulador.
@glos triangulación; PROSEC; origen real
`);

C("12.3", `
@sit Ramiro compra refacciones a un distribuidor de Houston. Quiere el recorrido completo del camión hasta su bodega en Monterrey, con tiempos, costos y documentos.
@obj
- Recorrer una importación terrestre desde Estados Unidos.
- Coordinar a los actores de ambos lados de la frontera.
- Estimar costos y tiempos.
@exp
## La ruta típica
Bodega del vendedor en Houston → patio en Laredo, Texas → exportación en EE. UU. (si aplica) → pedimento pagado en México → transfer por el puente → aduana de Nuevo Laredo → transporte nacional → Monterrey.

## Etapas (estimadas)
| Etapa | Tiempo | Documentos | Responsable |
|---|---|---|---|
| Orden de compra | Días | Orden de compra (Incoterm DAP Laredo o FCA) | Ramiro y distribuidor |
| Recolección y traslado a Laredo | 1 día | Documentos de embarque | Transportista de EE. UU. |
| Exportación en EE. UU. | Horas | Declaración electrónica cuando la exige EE. UU. | Exportador o su agente |
| Pedimento | Horas | Factura, certificación T-MEC, acuse de valor, MVE | Agente aduanal mexicano |
| Pago | Horas | Pedimento pagado | Ramiro o agente |
| Transfer y modulación | Horas | Documento de operación con código | Transfer y aduana |
| Traslado a Monterrey | 3 a 4 horas | Carta Porte | Transportista mexicano |

## Costos (estimados)
| Concepto | Monto |
|---|---|
| Mercancía | 8,500 USD |
| Flete Houston–Laredo | 650 USD |
| Transfer | 180 USD |
| Contribuciones (T-MEC: IGI 0 %, DTA con trato especial, IVA 16 %, prevalidación) | ≈ $25,510 |
| Agente aduanal y patio | ≈ $5,300 |
| Flete Nuevo Laredo–Monterrey | $4,500 |

## Puntos críticos
- **Factura y certificación de origen** listas antes de que el camión llegue a Laredo.
- **Datos del camión y remolque** correctos en el pedimento.
- **Horarios** del puente y de la aduana.
- **Mercancía que no es originaria** (por ejemplo, refacciones fabricadas en Asia que vende un distribuidor de EE. UU.): no tiene preferencia T-MEC y puede caer en los aranceles 2026.
> Desde EE. UU. todo es rápido: si los documentos están listos, en 2 o 3 días la mercancía está en tu bodega.
@legal
Ley Aduanera (despacho terrestre), T-MEC (capítulos 4 y 5 sobre origen) y RGCE 2026.
@verif iva dtaTmec prevalidacion
@diag D5
@ej
**Una semana de Ramiro.**
1. Lunes: envía la orden; el distribuidor confirma y manda factura y certificación T-MEC.
2. Martes: recolección en Houston; el agente aduanal prepara el pedimento.
3. Miércoles 9:00: paga el pedimento; 11:00: transfer; 11:40: verde; 16:00: en Monterrey.
4. Total: 3 días. Costo real por pieza, unos 7 % por encima del precio en dólares convertido.
@prac
Pide al distribuidor que te diga, para cada producto, el país donde se fabricó. No todo lo que compras en EE. UU. es originario del T-MEC.
@err
- Suponer que todo lo comprado en EE. UU. es originario.
- Mandar la certificación de origen después del cruce.
- No coordinar con el transfer y los horarios del puente.
@act
Ordena las etapas de una importación terrestre desde EE. UU.
@sol
Orden de compra → recolección → traslado al patio fronterizo → exportación en EE. UU. (si aplica) → pedimento pagado → transfer y modulación → traslado nacional con Carta Porte.
@quiz
? ¿Cuánto suele tardar una importación por camión desde Texas a Monterrey con documentos listos?
* De 2 a 3 días
- 2 meses
- 6 meses
> Si el pedimento se paga antes del cruce.
?v Una refacción fabricada en Asia que vende un distribuidor de EE. UU. no es originaria del T-MEC.
> El origen es dónde se produjo.
? ¿Qué debe estar listo antes de que el camión llegue a la frontera?
- La Carta Porte del año pasado
* Factura, certificación de origen y pedimento pagado
- La devolución del contenedor
> Así el cruce es fluido.
? ¿Qué Incoterm es común en compras terrestres a distribuidores de EE. UU.?
* DAP Laredo, Texas, o FCA
- CIF
- FAS
> Los marítimos no aplican.
?f El IVA no se paga en importaciones originarias del T-MEC.
> El T-MEC reduce aranceles, no el IVA.
@res
- La ruta va de la bodega en EE. UU. al patio fronterizo, transfer, aduana y Monterrey.
- Toma de 2 a 3 días con documentos listos.
- T-MEC puede dar arancel 0 %, pero el IVA se paga.
- No todo lo comprado en EE. UU. es originario.
- Coordina horarios y datos del camión.
@glos importación terrestre; transfer; T-MEC
`);

C("12.4", `
@sit Ramiro recibe de un nuevo distribuidor una certificación de origen T-MEC para unos filtros. Su agente le pregunta: «¿Estás seguro de que son originarios? Esa marca fabrica en China». ¿Cómo se usa bien el T-MEC?
@obj
- Aplicar los pasos para pedir el trato preferencial del T-MEC.
- Reconocer cuándo una mercancía comprada en EE. UU. no es originaria.
- Cumplir las obligaciones del importador que pide preferencia.
@exp
## Cinco pasos para usar el T-MEC
1. **Clasifica** la mercancía: la regla de origen depende de la fracción.
2. **Confirma el origen** con el exportador o productor: ¿cumple la regla específica?
3. **Obtén la certificación de origen** con los datos mínimos.
4. **Declara la preferencia** en el pedimento (con los identificadores correspondientes).
5. **Conserva** la certificación y la documentación de soporte durante el plazo que exige el tratado y la ley.

## Obligaciones del importador
- Tener la certificación **al momento de declarar** la preferencia.
- Si sabe o tiene razones para creer que la certificación es incorrecta, **corregir** la declaración y pagar lo que corresponda.
- Atender **verificaciones de origen** de la autoridad.
- Si no tenía la certificación al importar, el tratado permite pedir la preferencia después, dentro de un plazo, mediante rectificación y solicitud de devolución, en las condiciones aplicables.

## Cuándo desconfiar
- La marca o el fabricante producen fuera de la región.
- El distribuidor no puede explicar el proceso ni los insumos.
- La certificación es genérica o le faltan datos mínimos.
- El precio es muy bajo para un producto regional.

## Lo que el T-MEC no cambia
- El **IVA** se paga igual.
- Las **NOM** y **regulaciones** aplican igual.
- El **padrón** y el **agente aduanal** siguen siendo necesarios.

## Contexto 2026
La revisión conjunta del 1 de julio de 2026 terminó sin la extensión a 16 años; el tratado sigue vigente con revisiones anuales. Las preferencias y reglas de origen no cambiaron por esa revisión, pero hay negociaciones en curso: vigila las novedades.
> El T-MEC da arancel preferencial a lo originario, con prueba de origen y documentación. Comprado en EE. UU. no es lo mismo que originario.
@legal
T-MEC, capítulos 4 (reglas de origen), 5 (procedimientos de origen) y 6 (textiles), y las Reglamentaciones Uniformes publicadas por México. Ley Aduanera, arts. 36-A y 59.
@verif tmec dtaTmec
@ej
**Los filtros de Ramiro.**
1. Pregunta al distribuidor: el fabricante produce en China.
2. No son originarios: no aplica el T-MEC; pagarán el arancel general (posiblemente aumentado en 2026).
3. Busca un filtro equivalente fabricado en EE. UU. o México y pide la certificación del productor.
4. Compara costos de ambas opciones en el simulador.
@prac
Haz una lista de tus productos con el país de fabricación y quién emite la certificación. Revisa la lista cada vez que cambie un proveedor o un modelo.
@err
- Declarar T-MEC solo porque el proveedor está en EE. UU.
- No conservar la certificación.
- Pensar que el T-MEC elimina el IVA o las NOM.
@act
Ordena los cinco pasos para usar el T-MEC.
@sol
Clasificar → confirmar el origen → obtener la certificación → declarar la preferencia → conservar documentos.
@quiz
?o Ordena los pasos para usar el T-MEC
~ Clasificar la mercancía
~ Confirmar que cumple la regla de origen
~ Obtener la certificación de origen
~ Declarar la preferencia en el pedimento
~ Conservar la documentación
> Sin certificación no se pide la preferencia.
?v El T-MEC no elimina el IVA de la importación.
> El IVA se paga igual.
? ¿Qué señal hace desconfiar de una certificación T-MEC?
* Que el fabricante produzca fuera de la región
- Que el distribuidor responda rápido
- Que la factura esté en dólares
> El origen depende de dónde se produjo.
? ¿Qué pasó en la revisión conjunta del T-MEC de julio de 2026?
- El tratado terminó
* No se acordó la extensión a 16 años; sigue vigente con revisiones anuales
- Se eliminaron las reglas de origen
> Las preferencias continúan.
?f Si un proveedor está en EE. UU., su mercancía siempre tiene preferencia T-MEC.
> Debe ser originaria.
@res
- Clasifica, confirma origen, obtén certificación, declara y conserva.
- El importador debe tener la certificación al declarar y corregir si es incorrecta.
- Desconfía si el fabricante produce fuera de la región.
- El T-MEC no elimina IVA, NOM ni padrón.
- El tratado sigue vigente tras la revisión de 2026.
@glos certificación de origen; verificación de origen; T-MEC
`);

C("12.5", `
@sit Un productor canadiense de miel y jarabe de maple le ofrece a Sofía distribuir en México. Canadá también está en el T-MEC, pero la ruta es más larga. ¿Cómo llega la mercancía?
@obj
- Conocer las rutas de importación desde Canadá.
- Aplicar el T-MEC a mercancía canadiense.
- Identificar requisitos especiales de alimentos canadienses.
@exp
## Rutas
| Ruta | Comentario |
|---|---|
| **Terrestre o ferroviaria por EE. UU.** | La mercancía cruza Estados Unidos en tránsito (sin importarse allá) y entra por la frontera norte |
| **Marítima** | Desde Vancouver u otros puertos del Pacífico a Manzanillo o Lázaro Cárdenas; desde puertos del Atlántico a Veracruz o Altamira |
| **Aérea** | Para mercancía urgente o de alto valor |

## El tránsito por Estados Unidos
Cuando la mercancía canadiense cruza EE. UU. por tierra, viaja en un régimen de tránsito estadounidense sin pagar impuestos allá. Al llegar a México se despacha como importación desde Canadá. Coordina con un agente de carga con experiencia en esta ruta.

## T-MEC con Canadá
Las reglas son las mismas que con EE. UU.: mercancía **originaria**, **certificación de origen** con datos mínimos y documentación de soporte. Ciertos productos agrícolas tienen reglas o cupos específicos entre México y Canadá: revisa la fracción.

## Alimentos y productos agrícolas
- **COFEPRIS:** requisitos sanitarios y etiquetado conforme a la NOM-051 (sellos de advertencia).
- **SENASICA:** requisitos zoosanitarios o fitosanitarios según el producto (la miel, por ejemplo, tiene requisitos de origen animal).
- **Etiquetado en español** antes de comercializar.

## Productos típicos de Canadá
Carne de cerdo y res, granos, canola, productos del mar, maquinaria, autopartes y productos forestales.
> Canadá es socio T-MEC, pero la distancia hace que la logística (tránsito por EE. UU. o barco) sea lo más importante a planear.
@legal
T-MEC, capítulos 2, 3 (agricultura), 4 y 5. Ley Aduanera. Requisitos de COFEPRIS y SENASICA por producto.
@verif tmec
@ej
**La miel de Sofía (estimado).**
1. Ruta: camión de Ontario a Laredo con tránsito por EE. UU. (5 a 7 días).
2. Revisa en SENASICA la hoja de requisitos zoosanitarios para miel de Canadá.
3. Etiquetado con NOM-051 y requisitos sanitarios.
4. Certificación de origen T-MEC del productor canadiense.
5. Arancel preferencial, pero IVA y requisitos sanitarios completos.
@prac
Para alimentos, revisa los requisitos sanitarios antes de negociar el precio: si el producto no puede cumplirlos, el trato no sirve.
@err
- Pensar que la mercancía canadiense paga impuestos en EE. UU. al cruzar en tránsito.
- Olvidar requisitos de SENASICA en productos de origen animal.
- Confundir T-MEC con ausencia de regulaciones.
@act
¿Qué ruta propondrías? (a) 2 contenedores de carne congelada de Vancouver a Ciudad de México; (b) maquinaria de Toronto a Monterrey.
@sol
(a) Marítima a Manzanillo o Lázaro Cárdenas en contenedores refrigerados (o terrestre refrigerado por EE. UU., según costo y tiempo). (b) Terrestre o ferroviaria en tránsito por EE. UU. a Nuevo Laredo.
@quiz
? ¿Cómo puede llegar por tierra mercancía de Canadá a México?
* Cruzando EE. UU. en tránsito, sin importarse allá
- No puede llegar por tierra
- Solo en avión
> Entra por la frontera norte.
?v Con Canadá aplican las reglas de origen y certificación del T-MEC.
> Igual que con EE. UU.
? ¿Qué autoridad revisa requisitos de la miel por ser de origen animal?
- SEDENA
* SENASICA
- CONAGUA
> Además de COFEPRIS para el etiquetado y la sanidad.
? ¿Qué NOM regula el etiquetado de alimentos preenvasados?
* NOM-051
- NOM-004
- NOM-020
> Incluye sellos de advertencia.
?f El T-MEC elimina los requisitos sanitarios de los alimentos canadienses.
> Las regulaciones aplican igual.
@res
- Desde Canadá se llega por tierra (tránsito por EE. UU.), mar o aire.
- El T-MEC aplica con las mismas reglas de origen.
- Los alimentos requieren COFEPRIS, SENASICA y NOM-051.
- Algunos agrícolas tienen reglas o cupos específicos.
- La logística es lo más importante a planear.
@glos tránsito internacional; Canadá; requisitos zoosanitarios
`);

C("12.6", `
@sit Sofía encuentra un productor de aceite de oliva en Jaén, España, y una fábrica de envases en Italia. Le dicen que con el «tratado con Europa» puede pagar menos arancel. ¿Cómo funciona?
@obj
- Conocer las rutas desde Europa y sus tiempos.
- Aplicar el tratado con la Unión Europea y su situación en 2026.
- Identificar requisitos frecuentes de productos europeos.
@exp
## Rutas
Puertos europeos (Valencia, Barcelona, Algeciras, Génova, Hamburgo, Róterdam, Amberes) → Atlántico → **Veracruz** o **Altamira**, en **15 a 30 días**. Para urgentes, avión a la Ciudad de México o Guadalajara.

## El tratado con la Unión Europea
- Desde **2000** está vigente el tratado de libre comercio con la UE (TLCUEM), que da preferencias a la mayoría de los productos industriales y a muchos agrícolas.
- En **mayo de 2026** se firmaron el **Acuerdo Global Modernizado** y el **Acuerdo Comercial Interino**, que amplían las preferencias (por ejemplo, en productos agrícolas) y modernizan reglas de origen y procedimientos. La UE concluyó su parte en julio de 2026; falta confirmar la entrada en vigor por parte de México. **Mientras no entre en vigor, aplica el TLCUEM de 2000.**

## Prueba de origen
Con el TLCUEM vigente: **certificado de circulación EUR.1** o **declaración en factura** (por exportadores autorizados o envíos de bajo valor). El nuevo acuerdo prevé mecanismos de autocertificación: verifica su aplicación cuando entre en vigor.

## AELC
Suiza, Noruega, Islandia y Liechtenstein no son parte de la UE: tienen su propio tratado con México (AELC), con reglas propias.

## Requisitos frecuentes
- **Alimentos y bebidas:** COFEPRIS, NOM-051, requisitos de SENASICA para ciertos productos; bebidas alcohólicas con IEPS y requisitos propios.
- **Maquinaria:** NOM aplicables y, si es usada, permisos.
- **Cosméticos:** COFEPRIS y etiquetado.
- **DTA:** con trato preferencial, cuota fija.
> Europa ofrece preferencias amplias con el TLCUEM, y el nuevo acuerdo las ampliará cuando entre en vigor; la prueba de origen es la llave.
@legal
Decisión 2/2000 del Consejo Conjunto UE–México (TLCUEM) y su anexo de reglas de origen. Acuerdo Global Modernizado y Acuerdo Comercial Interino (firmados el 22/05/2026, pendientes de entrada en vigor). Tratado México–AELC.
@verif agm dtaCuota
@ej
**El aceite de oliva de Sofía (estimado).**
1. Ruta: Valencia–Veracruz, 18 días, contenedor de 20 pies.
2. Prueba de origen: el productor es exportador autorizado y emite la declaración en factura.
3. Arancel: preferencial conforme al TLCUEM (consulta la tasa en SNICE).
4. DTA: cuota fija por trato preferencial.
5. Requisitos: COFEPRIS y NOM-051 (etiquetado con información en español).
@prac
Pide al exportador europeo que confirme por escrito si emitirá EUR.1 o declaración en factura, y que sea **exportador autorizado** si los envíos superan el umbral para declaración simple.
@err
- Pensar que el nuevo acuerdo ya está vigente.
- Confundir Suiza o Noruega con la UE.
- Olvidar requisitos sanitarios de alimentos europeos.
@act
¿Qué prueba de origen pedirías? (a) Vino de Francia con el TLCUEM vigente; (b) relojes de Suiza.
@sol
(a) EUR.1 o declaración en factura (exportador autorizado). (b) La prueba que prevé el tratado México–AELC (no el de la UE).
@quiz
? ¿Desde cuándo está vigente el tratado de libre comercio con la Unión Europea?
* Desde 2000
- Desde 2026
- No existe
> El Acuerdo Global Modernizado lo actualizará.
?v Mientras el Acuerdo Global Modernizado no entre en vigor, aplica el TLCUEM de 2000.
> Verifica la fecha de entrada en vigor.
? ¿Qué prueba de origen se usa con el TLCUEM vigente?
- La Carta Porte
* El EUR.1 o la declaración en factura
- El pedimento
> Según el exportador y el monto.
? ¿A qué puertos mexicanos llega normalmente la carga de Europa?
- Manzanillo y Ensenada
* Veracruz y Altamira
- Mazatlán
> Por el Atlántico.
?f Suiza forma parte del tratado con la Unión Europea.
> Tiene su propio tratado (AELC).
@res
- Desde Europa se llega por el Atlántico a Veracruz o Altamira en 15 a 30 días.
- El TLCUEM (2000) sigue vigente; el nuevo acuerdo de 2026 está pendiente.
- La prueba de origen es EUR.1 o declaración en factura.
- AELC es un tratado distinto.
- Alimentos y cosméticos tienen requisitos sanitarios.
@glos TLCUEM; Acuerdo Global Modernizado; EUR.1; exportador autorizado; AELC
`);

C("12.7", `
@sit Ramiro quiere diversificar: herramientas de Japón, llantas de Corea del Sur y partes de Vietnam. Descubre que cada país asiático tiene una situación distinta con México.
@obj
- Distinguir los países asiáticos con y sin tratado con México.
- Evaluar el impacto de los aranceles 2026 por país.
- Aplicar la prueba de origen correcta.
@exp
## Situación por país (2026)
| País | Tratado con México | Comentario |
|---|---|---|
| **Japón** | Acuerdo de Asociación Económica (2005) y CPTPP | Preferencias amplias con prueba de origen |
| **Vietnam, Malasia, Singapur, Brunéi** | CPTPP | Preferencias para mercancía originaria |
| **Australia, Nueva Zelanda** | CPTPP | Ídem |
| **Corea del Sur** | Sin tratado de libre comercio | Arancel general; varias fracciones aumentaron en 2026 |
| **China** | Sin tratado | Arancel general; muchas fracciones aumentaron en 2026 |
| **Taiwán, India, Tailandia, Indonesia, Filipinas** | Sin tratado | Arancel general; posibles aumentos de 2026 |
!! La lista de miembros y adhesiones del CPTPP puede cambiar; verifica en la Secretaría de Economía.

## Consecuencias prácticas
- El **mismo producto** puede pagar 0 % desde Japón o Vietnam (si es originario) y 35 % desde Corea o China (si la fracción aumentó).
- Para usar el CPTPP o el acuerdo con Japón necesitas la **prueba de origen** de ese tratado y que la mercancía cumpla su regla de origen.
- Cuidado con productos «ensamblados» en un país con tratado con piezas de un país sin tratado: el origen depende de la regla específica.

## Logística
Todos llegan por el Pacífico (Manzanillo, Lázaro Cárdenas) en 18 a 35 días, o por avión.
> En Asia, el país de origen decide el arancel: con tratado puede ser cero; sin tratado, en 2026 puede ser muy alto.
@legal
Acuerdo de Asociación Económica México–Japón. Tratado Integral y Progresista de Asociación Transpacífico (CPTPP). Decreto que modifica la TIGIE (DOF 29/12/2025).
@verif aranceles2026 tratados
@ej
**Las llantas de Ramiro (estimado).**
1. Llanta de Corea del Sur: sin tratado; la fracción podría estar entre las aumentadas en 2026.
2. Llanta equivalente de Japón: originaria con prueba de origen; arancel preferencial.
3. Además, las llantas pueden requerir padrón sectorial y NOM.
4. Compara el costo total y elige Japón para la línea principal.
@prac
Antes de cotizar en Asia, arma una tabla por país con: tratado, arancel aplicable a tu fracción, prueba de origen necesaria y tiempo de tránsito.
@err
- Suponer que toda Asia tiene el mismo trato.
- Comprar en Vietnam mercancía que en realidad es de otro país sin verificar su origen.
- Olvidar que Corea del Sur no tiene tratado con México.
@act
Indica si hay tratado con México: Japón, Corea del Sur, Vietnam, India, Malasia.
@sol
Japón: sí (AAE y CPTPP). Corea del Sur: no. Vietnam: sí (CPTPP). India: no. Malasia: sí (CPTPP).
@quiz
? ¿Con qué país asiático NO tiene México tratado de libre comercio?
- Japón
- Vietnam
* Corea del Sur
> Corea del Sur no tiene tratado con México.
?v Vietnam y Malasia son parte del CPTPP con México.
> Con prueba de origen hay preferencias.
? ¿Qué decide el arancel en compras a Asia?
* El país de origen y si la mercancía cumple la regla de origen del tratado
- El idioma del proveedor
- El puerto de salida
> El origen, no la procedencia.
? ¿Qué acuerdo bilateral tiene México con Japón desde 2005?
- TLCUEM
* Acuerdo de Asociación Económica
- ALADI
> Además, ambos son miembros del CPTPP.
?f Un producto ensamblado en Vietnam con piezas chinas siempre es originario de Vietnam.
> Depende de la regla de origen específica.
@res
- Japón, Vietnam, Malasia, Singapur, Australia y Nueva Zelanda tienen tratado con México.
- China, Corea del Sur, Taiwán, India y otros no.
- El mismo producto puede pagar 0 % o 35 % según el origen.
- Usa la prueba de origen del tratado correcto.
- Verifica el origen real en productos ensamblados.
@glos CPTPP; Acuerdo de Asociación Económica; origen
`);

C("12.8", `
@sit Sofía encuentra café de Colombia, cacao de Perú y frutas deshidratadas de Chile. También le ofrecen productos de Brasil. ¿Qué tratados aplican en Latinoamérica?
@obj
- Conocer los tratados de México con países de América Latina.
- Distinguir tratados de libre comercio y acuerdos de alcance parcial (ALADI).
- Planear rutas desde Sudamérica y Centroamérica.
@exp
## Tratados de libre comercio en la región
| País o bloque | Tratado |
|---|---|
| **Colombia** | Tratado de libre comercio (vigente desde los años noventa) |
| **Chile** | Tratado de libre comercio |
| **Perú** | Acuerdo de Integración Comercial |
| **Colombia, Chile y Perú** | Además, Protocolo Comercial de la Alianza del Pacífico |
| **Uruguay** | Tratado de libre comercio |
| **Panamá** | Tratado de libre comercio |
| **Costa Rica, El Salvador, Guatemala, Honduras, Nicaragua** | Tratado de libre comercio único con Centroamérica |

## ALADI
Con **Brasil**, **Argentina**, **Paraguay**, **Ecuador**, **Bolivia**, **Cuba** y otros, México tiene **acuerdos de alcance parcial o de complementación económica** en el marco de la ALADI, que dan preferencias solo a **ciertos productos** (por ejemplo, del sector automotriz con Brasil y Argentina). Requieren el **certificado de origen ALADI**. Fuera de esos productos, se paga el arancel general.

## Rutas
- **Sudamérica:** marítimo a Manzanillo o Lázaro Cárdenas (Pacífico: Chile, Perú, Colombia) o a Veracruz o Altamira (Atlántico: Brasil, Argentina, Colombia), en 10 a 30 días; aéreo para perecederos.
- **Centroamérica:** terrestre por la frontera sur (Ciudad Hidalgo, Chiapas) o marítimo.

## Requisitos frecuentes
Productos agrícolas (café, cacao, frutas) requieren **SENASICA** (fitosanitarios) y, si son alimentos procesados, **COFEPRIS** y **NOM-051**.
> En Latinoamérica hay muchos tratados, pero con Brasil y Argentina las preferencias se limitan a productos específicos de acuerdos ALADI.
@legal
Tratados de libre comercio con Colombia, Chile, Perú, Uruguay, Panamá y Centroamérica; Protocolo Comercial de la Alianza del Pacífico; acuerdos ALADI (Tratado de Montevideo de 1980 y acuerdos de complementación económica).
@verif tratados
@ej
**Las compras de Sofía.**
1. Café verde de Colombia: tratado con Colombia o Alianza del Pacífico; requisitos fitosanitarios de SENASICA.
2. Cacao de Perú: Acuerdo de Integración Comercial o Alianza del Pacífico; SENASICA.
3. Fruta deshidratada de Chile: tratado con Chile; COFEPRIS y NOM-051 si es alimento preenvasado.
4. Galletas de Brasil: revisa si la fracción está en un acuerdo ALADI; si no, arancel general.
@prac
Cuando un país tiene varios tratados con México (por ejemplo, Colombia con su tratado bilateral y la Alianza del Pacífico), pregunta a tu agente cuál conviene usar por arancel y reglas de origen.
@err
- Suponer que Brasil tiene tratado de libre comercio con México.
- Olvidar el certificado de origen ALADI.
- No revisar requisitos fitosanitarios de productos agrícolas.
@act
Indica el tratado: (a) aguacate de Perú (ojo: México produce mucho); (b) autopartes de Brasil; (c) muebles de Guatemala.
@sol
(a) Acuerdo con Perú o Alianza del Pacífico, con requisitos fitosanitarios estrictos. (b) Posiblemente un acuerdo ALADI del sector automotriz (revisa la fracción). (c) Tratado único con Centroamérica.
@quiz
? ¿Qué tipo de acuerdo tiene México con Brasil?
* Acuerdos de alcance parcial en el marco de la ALADI
- Un tratado de libre comercio amplio
- Ninguno
> Las preferencias se limitan a productos específicos.
?v Colombia, Chile y Perú forman parte de la Alianza del Pacífico con México.
> Además de sus tratados bilaterales.
? ¿Qué certificado se usa en los acuerdos ALADI?
- EUR.1
* Certificado de origen ALADI
- Carta Porte
> Lo emite la autoridad o entidad habilitada del país exportador.
? ¿Por dónde entra la carga terrestre de Centroamérica?
* Por la frontera sur, por ejemplo Ciudad Hidalgo
- Por Nuevo Laredo
- Por Tijuana
> En Chiapas.
?f Fuera de los productos incluidos en un acuerdo ALADI, Brasil tiene arancel preferencial en todo.
> Se paga el arancel general.
@res
- México tiene tratados con Colombia, Chile, Perú, Uruguay, Panamá y Centroamérica.
- La Alianza del Pacífico agrega preferencias con Colombia, Chile y Perú.
- Con Brasil, Argentina y otros hay acuerdos ALADI limitados.
- Las rutas son marítimas, aéreas o terrestres por la frontera sur.
- Los productos agrícolas requieren SENASICA.
@glos ALADI; Alianza del Pacífico; certificado de origen ALADI; frontera sur
`);

Q("M12", `
? ¿Qué tienen en común China y Corea del Sur respecto a México?
* No tienen tratado de libre comercio con México
- Son miembros del T-MEC
- Son parte del CPTPP
> Pagan el arancel general.
?v Una mercancía comprada a un distribuidor de EE. UU. puede no ser originaria del T-MEC.
> Depende de dónde se fabricó.
? ¿Qué prueba de origen se usa con el TLCUEM vigente?
* EUR.1 o declaración en factura
- Certificado ALADI
- Carta Porte
> Mientras no entre en vigor el nuevo acuerdo.
? ¿Qué estrategia ante los aranceles a China es ilegal?
- Buscar un proveedor con origen real en un país con tratado
* Reetiquetar en un tercer país
- Ajustar el precio de venta
> Es triangulación.
?f Desde Canadá solo se puede importar por avión.
> Se puede por tierra en tránsito por EE. UU. o por mar.
`);
