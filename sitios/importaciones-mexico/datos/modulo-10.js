// Módulo 10. Transporte internacional.
C("10.1", `
@sit Sofía duda: ¿barco, avión o paquetería para su primer pedido de cosméticos de Corea (300 kg, 2 m³)? Cada opción cambia el costo, el tiempo y hasta el régimen aduanero.
@obj
- Comparar los modos de transporte por costo, tiempo, riesgo y volumen.
- Aplicar criterios para elegir el modo adecuado.
- Entender cómo el modo afecta al despacho y a los documentos.
@exp
## Los modos
| Modo | Costo relativo | Tiempo típico | Ideal para |
|---|---|---|---|
| **Marítimo** | El más bajo por kilo | Semanas | Volumen grande, mercancía no urgente |
| **Aéreo** | Alto | Días | Alto valor por kilo, urgente, perecedero, muestras |
| **Terrestre (camión)** | Medio | Días | Norteamérica y Centroamérica |
| **Ferrocarril** | Bajo en distancias largas | Días | Volumen grande en rutas con vía |
| **Mensajería** | Alto por kilo, pero simple | Días | Paquetes pequeños |
| **Multimodal** | Variable | Variable | Combinaciones (barco + tren + camión) |

## Criterios para elegir
1. **Valor por kilo:** cuanto más valioso y ligero, más tiene sentido el avión.
2. **Urgencia:** cuánto te cuesta esperar (ventas perdidas, temporada).
3. **Volumen y peso:** pocas cajas o un contenedor completo.
4. **Fragilidad y temperatura:** algunos productos necesitan contenedor refrigerado o manejo especial.
5. **Costo del dinero inmovilizado:** mientras la mercancía viaja, tu dinero no trabaja.
6. **Regulaciones:** mercancías peligrosas tienen restricciones, sobre todo en avión.
7. **Origen:** desde Asia o Europa no hay camión directo; desde EE. UU. sí.

## Efecto en la aduana
- El modo define el **documento de transporte** (BL, guía aérea, documentos del camión).
- Define la **aduana** de llegada (puerto, aeropuerto o frontera).
- El tipo de despacho cambia: la mensajería tiene un despacho simplificado; el camión cruza con pedimento ya pagado.
> El modo correcto es el que minimiza el costo total (flete + dinero inmovilizado + riesgos), no solo el flete.
@legal
Ley Aduanera, arts. 10, 20 (obligaciones de los transportistas) y 35 a 47 (despacho según el medio de transporte).
@ej
**Sofía compara (estimado).**
1. Marítimo consolidado: 2 m³ × 110 USD + gastos mínimos 400 USD = 620 USD, 35 días puerta a puerta.
2. Aéreo: peso volumétrico 2 m³ × 167 kg = 334 kg; cobra 334 kg × 6 USD = 2,004 USD, 7 días.
3. Valor del pedido: 6,000 USD. Costo financiero de 28 días extra al 18 % anual ≈ 83 USD.
4. Marítimo sigue siendo mucho más barato; elige marítimo y pide algunas cajas por avión para no quedarse sin inventario.
@herr C4
@prac
Combina modos: manda la mayor parte por barco y una pequeña parte urgente por avión para abastecerte mientras llega el barco.
@err
- Elegir avión por costumbre para mercancía pesada y barata.
- Ignorar el costo del dinero inmovilizado en el barco.
- Enviar mercancías peligrosas por avión sin verificar restricciones.
@act
Elige el modo: (a) 18 toneladas de tornillos de China; (b) 5 kg de chips electrónicos urgentes de Taiwán; (c) 2 tarimas de refacciones de Texas; (d) un paquete de 1 kg con muestras.
@sol
(a) Marítimo, contenedor completo. (b) Aéreo. (c) Terrestre (camión, carga consolidada). (d) Mensajería.
@quiz
? ¿Qué modo suele ser el más barato por kilo para volúmenes grandes desde Asia?
* Marítimo
- Aéreo
- Mensajería
> El barco tiene el menor costo por kilo.
? ¿Qué criterio favorece el transporte aéreo?
- Mercancía pesada y barata
* Alto valor por kilo y urgencia
- Volumen de contenedor completo
> El avión es caro pero rápido.
?v El costo del dinero inmovilizado durante el viaje forma parte del costo de elegir un modo.
> Mientras la mercancía viaja, tu dinero no trabaja.
? ¿Desde qué región es posible el transporte por camión directo a México?
- Asia
- Europa
* Norteamérica y Centroamérica
> Desde Asia o Europa se requiere barco o avión.
?f La elección del modo no afecta al despacho aduanero.
> Cambia documentos, aduana y tipo de despacho.
@res
- Cada modo tiene costo, tiempo y uso ideal distintos.
- Elige por valor por kilo, urgencia, volumen, fragilidad, costo del dinero y regulaciones.
- El modo define documento de transporte, aduana y tipo de despacho.
- Combinar modos ayuda a no quedarse sin inventario.
- Compara costos totales con la calculadora C4.
@glos modo de transporte; transporte multimodal; costo financiero
`);

C("10.2", `
@sit Marisol tiene 54 m³ de licuadoras. Su agente de carga le pregunta: «¿Un contenedor de 40 o dos de 20? ¿O consolidado?». Ella no sabe la diferencia.
@obj
- Distinguir carga de contenedor completo y carga consolidada.
- Conocer los tipos y medidas de contenedores.
- Decidir cuándo conviene cada opción.
@exp
## Contenedor completo y consolidado
| Opción | Qué es | Conviene cuando |
|---|---|---|
| **Contenedor completo** (en inglés se abrevia FCL) | Rentas un contenedor entero para tu carga | Llenas buena parte del contenedor (aprox. más de 15 m³ en uno de 20 pies) |
| **Carga consolidada** (LCL) | Compartes contenedor con otros importadores; pagas por metro cúbico o tonelada | Volúmenes pequeños |
La carga consolidada tiene **más manipulación** (consolidación en origen y desconsolidación en destino), lo que suma **días** y **riesgo de daño**; además, si otro importador del mismo contenedor tiene problemas, puede haber retrasos.

## Tipos de contenedores
| Tipo | Interior aproximado | Capacidad útil aproximada |
|---|---|---|
| 20 pies estándar | 5.90 × 2.35 × 2.39 m | ≈ 28 m³ |
| 40 pies estándar | 12.03 × 2.35 × 2.39 m | ≈ 58 m³ |
| 40 pies alto (HC) | 12.03 × 2.35 × 2.69 m | ≈ 68 m³ |
| Refrigerado | Similar, con equipo de frío | Menos espacio útil |
| Techo abierto o plataforma | Para carga sobredimensionada | Según la carga |
La **unidad de medida** del sector es el **TEU** (equivalente a un contenedor de 20 pies).

## Peso
Los contenedores tienen un **peso máximo** de carga, pero en México también cuentan los **límites de peso en carretera** para el camión que lo transporta. Mercancía muy pesada (metales, líquidos) puede llenar el peso antes que el volumen.

## Sello y número
Cada contenedor tiene un número de 4 letras y 7 dígitos y se cierra con un **sello** numerado. En el reconocimiento aduanero se verifica que el sello coincida con el declarado.
> Hasta unos 15 m³, compara consolidado contra un contenedor de 20; arriba de eso, el contenedor completo suele ganar.
@legal
Ley Aduanera, arts. 20 y 36-A (datos del transporte y contenedores en el pedimento). Normas de la autoridad de transporte sobre pesos y dimensiones (NOM de pesos y dimensiones vehiculares).
@diag D13
@ej
**La carga de Marisol: 500 cajas de 60 × 40 × 45 cm, 4.6 kg en promedio.**
1. Volumen: 500 × 0.108 m³ = 54 m³.
2. Un contenedor de 40 pies (≈ 58 m³ útiles) basta, con margen para el acomodo.
3. Peso: 2,310 kg, muy por debajo del límite.
4. Comparación: dos de 20 pies (≈ 56 m³ útiles) estarían muy justos; el de 40 suele costar menos que dos de 20.
5. Elige un contenedor de 40 pies.
@herr C5
@prac
Pide a tu proveedor un plan de carga (cuántas cajas por contenedor y cómo se acomodan) antes de reservar el espacio.
@err
- Reservar un contenedor sin calcular el volumen real con el acomodo.
- Elegir consolidado para volúmenes grandes por costumbre.
- Ignorar el límite de peso en carretera.
@act
Con la calculadora C5, calcula cuántas cajas de 50 × 40 × 30 cm y 8 kg caben en un contenedor de 20 pies.
@sol
Volumen por caja: 0.06 m³. Por volumen: 28 / 0.06 ≈ 466 cajas. Por peso: 25,000 / 8 = 3,125. Limita el volumen: ≈ 466 cajas (en la práctica, 10 % a 15 % menos por el acomodo).
@quiz
? ¿Qué significa carga consolidada?
* Compartir un contenedor con otros importadores
- Rentar un contenedor completo
- Enviar por avión
> Se paga por metro cúbico o tonelada.
? ¿Cuál es la capacidad útil aproximada de un contenedor de 40 pies estándar?
- 28 m³
* 58 m³
- 120 m³
> El de 40 alto tiene unos 68 m³.
?v El TEU es la unidad equivalente a un contenedor de 20 pies.
> Se usa para medir el movimiento de los puertos.
?n Una carga de 500 cajas de 0.108 m³ cada una. ¿Cuántos metros cúbicos son? | 54 | 0.5 | m³
> 500 × 0.108 = 54.
?f En la carga consolidada nunca hay retrasos por otros importadores.
> Si otro importador del contenedor tiene problemas, puede haber retrasos.
@res
- Contenedor completo o consolidado según el volumen.
- 20 pies ≈ 28 m³; 40 pies ≈ 58 m³; 40 alto ≈ 68 m³ útiles.
- El TEU mide contenedores de 20 pies equivalentes.
- El peso y los límites carreteros también cuentan.
- El sello y el número del contenedor se verifican en la aduana.
@glos contenedor completo; carga consolidada; TEU; sello del contenedor
`);

C("10.3", `
@sit La cotización de la naviera que recibió Marisol dice: flete base 1,900 USD, más recargo por combustible, recargo de temporada alta, cargo de terminal en origen, cargo de documentación… y al final son 2,500 USD.
@obj
- Identificar los componentes de una tarifa marítima.
- Entender por qué cambian los fletes y cuándo suben.
- Negociar y comparar cotizaciones completas.
@exp
## Componentes de una cotización marítima
| Concepto | Qué es |
|---|---|
| **Flete base** | El precio del transporte de puerto a puerto |
| **Recargo por combustible** | Ajuste por el precio del combustible del buque |
| **Recargo de temporada alta** | Se aplica cuando la demanda supera la capacidad |
| **Cargos de terminal en origen y destino** | Manejo del contenedor en los puertos |
| **Cargos de documentación** | Emisión del BL y otros documentos |
| **Recargos de seguridad o de congestión** | Por situaciones especiales |
| **Recargos por desequilibrio** | Cuando hay pocos contenedores disponibles en una ruta |
Algunos conceptos se pagan en origen (si el vendedor contrata) y otros en destino.

## Por qué cambian los fletes
- **Oferta y demanda:** temporadas altas de agosto a octubre (antes de las compras de fin de año) y antes del Año Nuevo chino.
- **Combustible:** su precio se traslada con el recargo.
- **Crisis y rutas:** cierres de canales, conflictos, sequías en el Canal de Panamá o congestión portuaria han hecho subir los fletes varias veces en los últimos años.
- **Capacidad:** cuando las navieras retiran buques, sube el precio.

## Contratos y cotizaciones
- **Tarifa al contado:** la del momento; cambia cada semana.
- **Contratos** con vigencia (mensual, trimestral, anual): para volúmenes regulares.
- Pide siempre **vigencia**, **días libres** en destino y la lista completa de recargos.

## El papel del agente de carga
El agente de carga negocia con varias navieras y puede conseguir mejores tarifas por volumen. Compara su cotización total, no solo el flete base.
> El flete base es solo una parte: compara el total con todos los recargos y los días libres.
@legal
Las tarifas y recargos se rigen por los contratos de transporte y las condiciones de las navieras. El flete y sus recargos hasta el lugar de entrada son incrementables del valor en aduana (Ley Aduanera, art. 65).
@ej
**La cotización de Marisol (cifras estimadas).**
| Concepto | USD |
|---|---|
| Flete base | 1,900 |
| Recargo por combustible | 280 |
| Recargo de temporada alta | 200 |
| Terminal en origen | 120 |
| Documentación | 0 (en destino) |
| **Total hasta Manzanillo** | **2,500** |
| Gastos de destino (aparte): liberación del BL, terminal | ≈ 450 |
@prac
Cuando pidas cotizaciones, usa una tabla igual para todas y llénala con cada concepto. Así ves qué incluye y qué no cada proveedor.
@err
- Comparar solo el flete base.
- No preguntar por la vigencia de la tarifa.
- Embarcar en temporada alta sin reservar con anticipación.
@act
Investiga con un agente de carga (o en una cotización de ejemplo) qué recargos aplican hoy en la ruta Asia–Manzanillo y cuántos días libres da la naviera en destino.
@sol
La respuesta depende del momento. Debes obtener: flete base, recargos (combustible, temporada, terminal, documentación), vigencia de la tarifa y días libres en destino.
@quiz
? ¿Qué es el recargo por combustible?
* Un ajuste del flete por el precio del combustible del buque
- Un impuesto mexicano
- El costo del camión nacional
> Se traslada al cliente.
? ¿Cuándo suele aplicarse el recargo de temporada alta?
- En enero en todas las rutas siempre
* Cuando la demanda supera la capacidad, como antes de las compras de fin de año
- Nunca
> Por ejemplo, de agosto a octubre.
?v La tarifa al contado puede cambiar cada semana.
> Pide cotizaciones con vigencia.
? ¿Qué debes pedir además del flete en una cotización?
- El color del buque
* Vigencia, días libres en destino y lista completa de recargos
- El nombre del capitán
> Sin esos datos no puedes comparar.
?f El flete base es el único costo del transporte marítimo.
> Hay recargos y gastos de origen y destino.
@res
- La tarifa marítima incluye flete base y varios recargos.
- Los fletes cambian por demanda, combustible, crisis y capacidad.
- Hay tarifas al contado y contratos con vigencia.
- Pide vigencia, días libres y recargos completos.
- Compara cotizaciones con una tabla uniforme.
@glos flete base; recargo por combustible; recargo de temporada alta; días libres
`);

C("10.4", `
@sit Marisol pregunta a su agente: «¿Por qué siempre Manzanillo? ¿No conviene Lázaro Cárdenas o Veracruz?». La respuesta depende del origen, del destino y de la conexión con trenes y carreteras.
@obj
- Conocer los principales puertos de carga de México.
- Comparar sus ventajas según el origen y el destino de la mercancía.
- Considerar congestión, conexión ferroviaria y servicios.
@exp
## Los puertos principales
| Puerto | Costa | Fortalezas | Destinos naturales |
|---|---|---|---|
| **Manzanillo** (Colima) | Pacífico | El mayor puerto de contenedores del país; muchas rutas desde Asia | Guadalajara, Bajío, Ciudad de México |
| **Lázaro Cárdenas** (Michoacán) | Pacífico | Aguas profundas; conexión ferroviaria directa al centro y norte | Ciudad de México, Bajío, Monterrey (por tren) |
| **Ensenada** (Baja California) | Pacífico | Cercanía a la península y la frontera | Baja California |
| **Mazatlán** y **Guaymas** | Pacífico | Regionales | Noroeste |
| **Veracruz** | Golfo | Histórico; carga general, autos y contenedores; conexión con el centro | Ciudad de México, Puebla, centro |
| **Altamira** y **Tampico** (Tamaulipas) | Golfo | Carga industrial y química; cercanía al noreste | Monterrey, San Luis Potosí |
| **Coatzacoalcos** y **Salina Cruz** | Golfo y Pacífico | Corredor interoceánico del istmo de Tehuantepec | Sureste |
| **Progreso** (Yucatán) | Golfo | Península de Yucatán | Mérida, Cancún |

## Cómo elegir
1. **Origen:** desde Asia, Pacífico (Manzanillo o Lázaro Cárdenas). Desde Europa o la costa este de EE. UU., Golfo (Veracruz o Altamira).
2. **Destino final:** el puerto más cercano a tu bodega reduce el flete nacional.
3. **Conexión ferroviaria:** útil para volúmenes grandes al interior.
4. **Congestión:** en temporadas altas algunos puertos se saturan y aumentan los tiempos de liberación.
5. **Servicios:** agente aduanal, terminal, almacenaje, laboratorios, inspección sanitaria disponible.

## Tiempos dentro del puerto
Desde que el buque llega hasta que el contenedor sale pueden pasar **de 2 a 7 días** o más, según la terminal, el reconocimiento y la documentación. Por eso los días libres de almacenaje y de contenedor importan.
!! Los volúmenes de cada puerto cambian año con año; consulta las estadísticas de las administraciones portuarias.
> El mejor puerto es el que minimiza el costo total puerta a puerta y el tiempo, no el más famoso.
@legal
Ley Aduanera, art. 10 (aduanas autorizadas). Ley de Puertos y reglas de operación de cada administración portuaria.
@diag D4
@ej
**Marisol compara para Guadalajara (estimado).**
1. Manzanillo: flete nacional ≈ $28,000; 4 a 5 horas de carretera.
2. Lázaro Cárdenas: flete marítimo similar; traslado a Guadalajara más largo, ≈ $38,000.
3. Veracruz: ruta más larga desde Asia (vía Panamá) y 10 horas de carretera.
4. Manzanillo gana, salvo en temporada de congestión fuerte, cuando compara con Lázaro Cárdenas.
@prac
Pide a tu agente de carga dos cotizaciones con puertos distintos y compara el total puerta a puerta, incluido el flete nacional.
@err
- Elegir el puerto sin considerar el flete nacional.
- Ignorar la congestión en temporada alta.
- Escoger un puerto donde tu agente aduanal no opera.
@act
Propón un puerto: (a) maquinaria de Alemania para Puebla; (b) muebles de Vietnam para Ciudad de México; (c) químicos de Houston por barco para Monterrey.
@sol
(a) Veracruz. (b) Manzanillo o Lázaro Cárdenas (con tren). (c) Altamira.
@quiz
? ¿Cuál es el mayor puerto de contenedores de México?
* Manzanillo
- Progreso
- Mazatlán
> Es la entrada natural de Asia al occidente y centro.
? ¿Qué puerto del Pacífico destaca por su conexión ferroviaria al centro y norte?
- Ensenada
* Lázaro Cárdenas
- Veracruz
> Tiene aguas profundas y tren directo.
?v Desde Europa, los puertos naturales de llegada están en el Golfo de México.
> Veracruz y Altamira, por ejemplo.
? ¿Qué debe considerarse al elegir puerto además del flete marítimo?
* El flete nacional, la congestión y los servicios disponibles
- Solo el nombre del puerto
- El clima de la ciudad
> Importa el costo total puerta a puerta.
?f Todos los contenedores salen del puerto el mismo día que llega el buque.
> Suelen pasar de 2 a 7 días o más.
@res
- Manzanillo y Lázaro Cárdenas dominan la carga de Asia.
- Veracruz y Altamira reciben carga del Atlántico.
- Elige por origen, destino, tren, congestión y servicios.
- Dentro del puerto pasan varios días hasta la salida.
- Compara el costo total puerta a puerta.
@glos puerto; terminal portuaria; corredor interoceánico
`);

C("10.5", `
@sit Ramiro necesita 40 sensores electrónicos de Alemania para un cliente que paga muy bien pero los quiere en una semana. El barco no es opción. ¿Cómo funciona la carga aérea?
@obj
- Explicar cómo funciona la carga aérea y sus actores.
- Conocer los principales aeropuertos de carga de México.
- Identificar las restricciones del transporte aéreo.
@exp
## Cómo funciona
1. El proveedor o el agente de carga entrega la mercancía en el aeropuerto de origen.
2. El agente de carga la **consolida** con otras y la entrega a la **aerolínea** con una **guía madre**; a ti te da una **guía hija**.
3. Vuela, a veces con escalas.
4. En México, llega al **recinto fiscalizado** del aeropuerto, donde se despacha.

## Aeropuertos de carga
| Aeropuerto | Comentario |
|---|---|
| **AIFA** (Felipe Ángeles, Estado de México) | Desde 2023 concentra los vuelos exclusivos de carga que antes operaban en el AICM |
| **AICM** (Ciudad de México) | Carga en vuelos de pasajeros (en bodega) |
| **Guadalajara** | Importante para electrónica y occidente |
| **Monterrey** | Industria del noreste |
| **Querétaro** | Industria aeroespacial y del Bajío |
| **Otros** | Mérida, Cancún, Tijuana, Chihuahua |

## Tarifas
Se cobra por **kilo cobrable** (el mayor entre el real y el volumétrico, lección 10.8), con mínimos por envío y recargos (combustible, seguridad). Hay tarifas por rangos: a más kilos, menor precio por kilo.

## Restricciones
- **Mercancías peligrosas:** baterías de litio, aerosoles, perfumes, pinturas, químicos requieren declaración especial, embalaje certificado y a veces no pueden volar en aviones de pasajeros.
- **Dimensiones:** las piezas muy grandes solo caben en aviones cargueros.
- **Perecederos:** necesitan manejo de temperatura.

## Despacho rápido, documentos rápidos
Como la carga llega en días, ten listos factura, lista de empaque, guías, permisos y NOM **antes del vuelo**. El almacenaje aeroportuario también cobra después de los días libres.
> El avión ahorra semanas; aprovecha esa ventaja teniendo los documentos listos antes de que despegue.
@legal
Ley Aduanera, arts. 10, 20 y 36-A. Reglas de transporte aéreo de mercancías peligrosas (normas internacionales de aviación civil). Decreto de 2023 sobre la operación de carga en el AIFA.
@ej
**Los sensores de Ramiro (estimado).**
1. 40 sensores en 2 cajas: 18 kg reales; volumétrico 22 kg → cobra 22 kg.
2. Tarifa 7.50 USD por kilo + recargos 30 USD = 195 USD.
3. Vuelo Fráncfort–AIFA en 2 días; despacho en 1 día; traslado a Monterrey en 1 día.
4. Envía documentos a su agente el día del vuelo. El cliente recibe en 5 días.
@prac
Para envíos aéreos frecuentes, negocia con tu agente de carga una tarifa por rango de peso y pregunta qué recargos son fijos.
@err
- Enviar baterías de litio sin declararlas.
- No considerar el peso volumétrico.
- Mandar documentos al agente cuando la carga ya llegó.
@act
Calcula el costo aéreo: peso real 30 kg, volumétrico 45 kg, tarifa 6 USD por kilo, recargos fijos 40 USD.
@sol
Se cobran 45 kg: 45 × 6 = 270 USD + 40 = 310 USD.
@quiz
? ¿Qué aeropuerto concentra los vuelos exclusivos de carga de la zona metropolitana desde 2023?
* El AIFA
- Cancún
- Tijuana
> Por decreto se trasladaron del AICM al AIFA.
?n Peso real 30 kg, volumétrico 45 kg, tarifa 6 USD/kg y recargos de 40 USD. ¿Costo total en USD? | 310 | 0.5 | USD
> 45 × 6 + 40.
?v Las baterías de litio son mercancías peligrosas para el transporte aéreo.
> Requieren declaración y embalaje especiales.
? ¿Qué documento entrega el agente de carga a cada cliente?
- La guía madre
* La guía hija
- El pedimento
> La aerolínea emite la madre.
?f En carga aérea se cobra siempre el peso real, aunque la caja sea grande y ligera.
> Se cobra el mayor entre real y volumétrico.
@res
- La carga aérea se consolida y viaja con guía madre e hija.
- AIFA, AICM, Guadalajara, Monterrey y Querétaro son aeropuertos clave.
- Se cobra por kilo cobrable con mínimos y recargos.
- Las mercancías peligrosas tienen restricciones.
- Ten los documentos listos antes del vuelo.
@glos carga aérea; kilo cobrable; mercancías peligrosas
`);

C("10.6", `
@sit Ramiro manda su primera carga en camión desde Houston. Le hablan de «transfer», «patio», «tracto mexicano» y «cruce en el puente del comercio mundial». Quiere entender el cruce paso a paso.
@obj
- Describir cómo cruza una carga terrestre de Estados Unidos a México.
- Conocer los actores del cruce: transportistas de cada lado y transfer.
- Identificar los principales puentes comerciales y tiempos.
@exp
## El cruce paso a paso
1. **Recolección** en el almacén del vendedor en EE. UU. por un transportista estadounidense.
2. **Traslado** a una bodega o patio en la ciudad fronteriza (por ejemplo, Laredo, Texas).
3. **Exportación en EE. UU.:** cuando corresponde, se presenta la declaración electrónica de exportación que exige EE. UU. por valor o tipo de mercancía (la hace el exportador o su agente).
4. **Despacho de importación en México:** el agente aduanal mexicano elabora y paga el pedimento antes del cruce.
5. **Transfer:** un transportista especializado cruza el remolque por el puente hasta la aduana mexicana.
6. **Modulación** en la aduana mexicana con el documento de operación del despacho (con código QR) y, si sale rojo, reconocimiento.
7. **Entrega** al transportista mexicano, que lleva la carga a su destino con **Carta Porte**.

## Por qué existe el transfer
Las reglas de cada país limitan que los camiones de uno operen libremente dentro del otro; por eso es común que un tracto especializado cruce el remolque en distancias cortas entre los patios de ambos lados.

## Principales cruces comerciales
| Cruce | Comentario |
|---|---|
| **Nuevo Laredo – Laredo** (varios puentes, incluido el del Comercio Mundial) | El de mayor valor de comercio terrestre |
| **Colombia, Nuevo León – Laredo** | Alternativa con menos congestión |
| **Ciudad Juárez – El Paso** | Industria maquiladora |
| **Reynosa – Pharr** | Perecederos y manufactura |
| **Piedras Negras – Eagle Pass** | Carga general y ferroviaria |
| **Nogales – Arizona** | Perecederos del Pacífico |
| **Tijuana / Otay – San Diego**, **Mexicali – Calexico** | Baja California |

## Programas de seguridad
Las empresas certificadas (en México, el **Operador Económico Autorizado**; en EE. UU., su programa equivalente) usan carriles exclusivos y tienen menos revisiones. Para un importador pequeño, contratar transportistas certificados puede acelerar el cruce.
> El camión de EE. UU. no entra a tu bodega: entre ambos lados hay patios, transfer y dos aduanas.
@legal
Ley Aduanera, arts. 10, 35 a 47 (despacho), 100-A a 100-C (Operador Económico Autorizado y esquemas de certificación). RGCE 2026 sobre el despacho en aduanas fronterizas.
@diag D5
@ej
**El cruce de Ramiro (tiempo y costo estimados).**
1. Día 1: recolección en Houston (650 USD hasta Laredo, Texas).
2. Día 2: su agente aduanal paga el pedimento; transfer por el puente (180 USD).
3. Día 2: modulación verde en Nuevo Laredo; el transportista mexicano carga el remolque.
4. Día 3: entrega en Monterrey ($4,500 de flete nacional) con Carta Porte.
@prac
Envía la factura y la prueba de origen a tu agente aduanal mientras el camión todavía está en Houston: así el pedimento estará pagado cuando llegue a la frontera.
@err
- Mandar los documentos cuando el camión ya está en la fila del puente.
- Olvidar la exportación del lado estadounidense.
- No coordinar el horario de la aduana con el transfer.
@act
Ordena los pasos del cruce terrestre de EE. UU. a México.
@sol
Recolección → traslado al patio fronterizo → exportación en EE. UU. (si aplica) → pedimento pagado → transfer → modulación en la aduana mexicana → entrega con Carta Porte.
@quiz
?o Ordena el cruce terrestre
~ Recolección en el almacén del vendedor
~ Traslado al patio en la frontera
~ Pedimento elaborado y pagado
~ Transfer por el puente y modulación
~ Entrega en México con Carta Porte
> El pedimento debe estar pagado antes del cruce.
? ¿Qué es el transfer?
* El cruce del remolque por el puente con un transportista especializado
- Un pago bancario
- Un tipo de pedimento
> Conecta los patios de ambos lados.
?v Nuevo Laredo es el cruce terrestre con mayor valor de comercio.
> Por él pasa buena parte del comercio con EE. UU.
? ¿Qué programa mexicano de certificación da beneficios en el cruce?
- El padrón sectorial
* El Operador Económico Autorizado
- La Carta Porte
> Da carriles exclusivos y menos revisiones.
?f El camión del vendedor estadounidense siempre entrega directo en tu bodega en México.
> Lo normal es que haya patios y transfer.
@res
- El cruce involucra transportistas de ambos lados, transfer y dos aduanas.
- El pedimento debe estar pagado antes del cruce.
- Nuevo Laredo, Colombia, Juárez, Reynosa y Tijuana son cruces clave.
- Los programas de certificación aceleran el cruce.
- Envía documentos con anticipación.
@glos transfer; patio fronterizo; Operador Económico Autorizado; cruce fronterizo
`);

C("10.7", `
@sit Marisol crece y quiere llevar contenedores de Lázaro Cárdenas a una bodega en el Bajío. Su agente de carga le sugiere «tren de doble estiba» en lugar de camión.
@obj
- Explicar el transporte ferroviario de carga en México.
- Entender el transporte multimodal y sus ventajas.
- Decidir cuándo conviene el tren.
@exp
## El ferrocarril de carga
México tiene una red ferroviaria operada por concesionarios privados, que conecta los puertos con el centro y el norte y cruza a Estados Unidos. Es eficiente para **volúmenes grandes** y **distancias largas**:
- Contenedores marítimos desde Manzanillo y Lázaro Cárdenas al Bajío, Ciudad de México y Monterrey.
- Cruces ferroviarios con EE. UU. (por ejemplo, Nuevo Laredo, Piedras Negras, Ciudad Juárez).
- Carga a granel (granos, minerales, acero) y automóviles.

## Multimodal
El transporte **multimodal** combina modos (barco + tren + camión) con un solo responsable o con varios contratos coordinados. Por ejemplo: buque Shanghái–Lázaro Cárdenas, tren hasta una terminal intermodal en el Bajío y camión hasta tu bodega.

## Ventajas y desventajas del tren
| Ventajas | Desventajas |
|---|---|
| Menor costo por tonelada en distancias largas | Menos flexibilidad de horarios |
| Menos emisiones | Necesita terminal intermodal y camión para el último tramo |
| Doble estiba (dos contenedores apilados) | Puede haber esperas por formación de trenes |
| Seguridad en ciertas rutas | No llega a todas partes |

## Aduana y tren
La mercancía puede **despacharse en el puerto** y luego viajar por tren como mercancía nacional, o viajar en **tránsito** (lección 13.6) a una aduana interior para despacharse allá. Cada opción tiene requisitos y costos distintos.
> Para contenedores de puerto al interior en distancias largas, compara siempre tren + camión contra camión directo.
@legal
Ley Reglamentaria del Servicio Ferroviario. Ley Aduanera, arts. 124 a 133 (tránsito de mercancías) y 36-A.
@ej
**Lázaro Cárdenas a Celaya (estimado).**
1. Camión directo: $42,000 por contenedor, 12 horas.
2. Tren a terminal intermodal en el Bajío + camión de última milla: $31,000, 2 a 3 días.
3. Para 4 contenedores al mes, el ahorro es de $44,000; Marisol acepta el tiempo extra para mercancía no urgente.
@prac
Pregunta a tu agente de carga por servicios intermodales «puerto–terminal–bodega» con precio total y tiempo garantizado.
@err
- Usar tren para mercancía urgente sin considerar esperas.
- Olvidar el costo del último tramo en camión.
- No coordinar el régimen aduanero (despacho en puerto o tránsito).
@act
¿Conviene el tren? (a) Un contenedor urgente de Manzanillo a Guadalajara; (b) 10 contenedores mensuales de Lázaro Cárdenas a Monterrey; (c) una tarima de Veracruz a Puebla.
@sol
(a) Camión: distancia corta y urgencia. (b) Tren: volumen y distancia larga. (c) Camión: volumen pequeño.
@quiz
? ¿Cuándo conviene más el ferrocarril?
* Para volúmenes grandes en distancias largas
- Para un paquete urgente
- Para una tarima en distancia corta
> El costo por tonelada baja con la distancia y el volumen.
? ¿Qué es el transporte multimodal?
- Un impuesto
* La combinación de varios modos de transporte en un mismo envío
- Un tipo de contenedor
> Por ejemplo, barco + tren + camión.
?v La doble estiba permite llevar dos contenedores apilados en el tren.
> Aumenta la capacidad.
? ¿Qué se necesita casi siempre después del tren?
- Un avión
* Un camión para el último tramo
- Un barco
> El tren llega a terminales, no a tu bodega.
?f El tren siempre es más rápido que el camión.
> Suele ser más lento pero más barato en distancias largas.
@res
- El tren conecta puertos, centro, norte y EE. UU.
- Es eficiente para volúmenes grandes y distancias largas.
- El multimodal combina barco, tren y camión.
- Hay que sumar el último tramo en camión.
- La mercancía se despacha en el puerto o viaja en tránsito.
@glos ferrocarril de carga; terminal intermodal; doble estiba; transporte multimodal
`);

C("10.8", `
@sit Sofía manda por avión unas cajas de esponjas: pesan poco pero son enormes. La aerolínea le cobra cinco veces más de lo que esperaba. Conoce el peso volumétrico de la peor manera.
@obj
- Calcular metros cúbicos, peso volumétrico y peso cobrable.
- Conocer los factores de conversión por modo.
- Optimizar el embalaje y la estiba para pagar menos.
@exp
## Metros cúbicos
Volumen de una caja (m³) = largo × ancho × alto (en metros). Si mides en centímetros: (L × A × H) / 1,000,000.

## Peso volumétrico
Los transportistas cobran por espacio y por peso. Para comparar, convierten el volumen en un **peso volumétrico** con un factor:
| Modo | Fórmula habitual | Equivalencia |
|---|---|---|
| **Aéreo** | (L × A × H en cm) / 6,000 | 1 m³ ≈ 167 kg |
| **Mensajería** | (L × A × H en cm) / 5,000 | 1 m³ ≈ 200 kg |
| **Marítimo consolidado** | 1 m³ = 1,000 kg | Se cobra por «peso o medida», lo que sea mayor |
Se cobra el **peso cobrable**: el **mayor** entre el peso real y el volumétrico.

## Estiba y tarimas
- **Tarimas:** las más comunes miden 1.20 × 1.00 m (americana) o 1.20 × 0.80 m (europea). Si son de madera, deben estar tratadas y marcadas conforme a la norma internacional de embalajes de madera (NIMF 15).
- **Acomodo:** las cajas no llenan el 100 % del espacio; usa un margen de 10 % a 15 %.
- **Peso:** no apiles más peso del que resisten las cajas inferiores.
- **Cajas a la medida:** reducen aire y costo.

## Cómo pagar menos
- Reduce el tamaño de las cajas (empaque más compacto, productos desarmados).
- Agrupa en tarimas bien acomodadas.
- En aéreo, evita productos voluminosos y ligeros; mándalos por barco.
> En transporte pagas espacio, no solo peso: una caja grande y ligera puede costar como una pesada.
@legal
Las fórmulas de peso volumétrico son prácticas comerciales de transportistas y aerolíneas. La norma internacional NIMF 15 regula el tratamiento de embalajes de madera (en México la verifica SENASICA).
@ej
**Las esponjas de Sofía.**
1. 10 cajas de 80 × 60 × 60 cm, 5 kg cada una.
2. Peso real total: 50 kg.
3. Volumen por caja: 0.288 m³; total: 2.88 m³.
4. Peso volumétrico aéreo: (80 × 60 × 60 / 6,000) × 10 = 48 × 10 = 480 kg.
5. Se cobran 480 kg, casi 10 veces el peso real. Por barco consolidado pagaría por 2.88 m³.
@herr C5
@prac
Pide a tu proveedor las medidas y el peso de cada caja **antes** de cotizar el flete. Muchas sorpresas vienen de cajas más grandes de lo esperado.
@err
- Cotizar con el peso real sin considerar el volumétrico.
- Usar tarimas de madera sin tratamiento.
- Llenar el contenedor al 100 % en el cálculo, sin margen de acomodo.
@act
Calcula: una caja de 60 × 40 × 45 cm y 12 kg. (a) Volumen; (b) peso volumétrico aéreo; (c) peso cobrable aéreo.
@sol
(a) 0.108 m³. (b) 60 × 40 × 45 / 6,000 = 18 kg. (c) 18 kg (mayor que 12).
@quiz
?n ¿Cuál es el volumen en m³ de una caja de 60 × 40 × 45 cm? | 0.108 | 1 | m³
> 60 × 40 × 45 / 1,000,000 = 0.108.
?n ¿Cuál es el peso volumétrico aéreo de esa caja (factor 6,000)? | 18 | 1 | kg
> 108,000 / 6,000 = 18.
? Si el peso real es 12 kg y el volumétrico 18 kg, ¿cuánto se cobra?
* 18 kg
- 12 kg
- 30 kg
> Se cobra el mayor.
?v En marítimo consolidado, 1 m³ suele equivaler a 1,000 kg para cobrar.
> Se cobra «peso o medida».
?f Las tarimas de madera no necesitan ningún tratamiento para importarse.
> Deben cumplir la norma internacional NIMF 15.
@res
- Volumen = largo × ancho × alto.
- Peso volumétrico aéreo = cm³ / 6,000; mensajería = cm³ / 5,000.
- Se cobra el mayor entre real y volumétrico.
- Las tarimas de madera deben estar tratadas (NIMF 15).
- Reducir el tamaño del empaque reduce el flete.
@glos metro cúbico; peso volumétrico; peso cobrable; NIMF 15; tarima
`);

C("10.9", `
@sit El buque que traía la carga de Marisol tuvo un incendio en otro contenedor. Su mercancía no se dañó, pero la naviera declara «avería gruesa» y le pide un depósito para liberar su contenedor. Sin seguro, tendría que pagar de su bolsillo.
@obj
- Explicar para qué sirve el seguro de carga y qué cubre.
- Conocer las coberturas, el valor asegurado y las exclusiones.
- Entender la avería gruesa y cómo reclamar.
@exp
## Por qué asegurar
La responsabilidad de las navieras, aerolíneas y transportistas por daños está **limitada** por ley y por contrato, y a menudo es muy inferior al valor de la mercancía. El **seguro de carga** protege tu inversión.

## Tipos de póliza
| Póliza | Para quién |
|---|---|
| **Por embarque** | Importaciones ocasionales |
| **Abierta o anual** | Importadores frecuentes: se declara cada embarque |

## Coberturas
- **Cobertura amplia** («todo riesgo», cláusulas A o equivalentes): cubre pérdida o daño por causas externas, salvo exclusiones.
- **Coberturas limitadas** (cláusulas B o C): solo riesgos nombrados, como hundimiento, incendio, colisión.
- Coberturas adicionales: robo, mojadura, huelgas, guerra, refrigeración, según el caso.

## Valor asegurado
Suele asegurarse el **valor CIF más 10 %** (para cubrir gastos y utilidad esperada). Puede incluir los impuestos de importación si se pacta.

## Exclusiones frecuentes
- **Embalaje inadecuado** o insuficiente.
- **Vicio propio** de la mercancía (por ejemplo, fruta que se descompone sola).
- **Demora** y pérdida de mercado.
- Desgaste normal, mermas ordinarias.
- Actos dolosos del asegurado.

## La avería gruesa
Cuando el buque está en peligro y se hacen sacrificios o gastos extraordinarios para salvar la expedición (por ejemplo, combatir un incendio o arrojar carga), **todos** los dueños de la carga contribuyen proporcionalmente al costo, aunque su mercancía no se haya dañado. La naviera puede retener la carga hasta que se garantice la contribución. Con seguro, la aseguradora da la garantía; sin seguro, pagas tú.

## Reclamar
1. Revisa la mercancía al recibirla y deja **constancia escrita** de daños en el documento de entrega.
2. Toma **fotografías**.
3. Avisa a la aseguradora **de inmediato** y a la naviera o transportista **por escrito**, dentro de los plazos.
4. Conserva documentos: BL, factura, lista de empaque, reporte de daños.
> Un seguro de 0.3 % del valor puede salvarte de perder el 100 % de tu mercancía o de pagar una avería gruesa.
@legal
Ley sobre el Contrato de Seguro. Ley de Navegación y Comercio Marítimos (avería gruesa y limitación de responsabilidad). Incoterms 2020 (seguro en CIF y CIP).
@ej
**La avería gruesa de Marisol (estimado).**
1. La naviera fija una contribución provisional de 8 % del valor de la carga: 0.08 × 38,615.50 = 3,089.24 USD.
2. Marisol tiene seguro: la aseguradora entrega la garantía y la naviera libera el contenedor.
3. Si no tuviera seguro, habría tenido que depositar ese dinero antes de recibir su mercancía.
@prac
Pide a tu corredor de seguros una póliza abierta si importas varias veces al año; suele ser más barata que asegurar cada embarque.
@err
- No asegurar porque «el barco nunca se hunde».
- Asegurar por menos del valor real.
- Recibir la mercancía sin revisar ni anotar daños.
- Avisar a la aseguradora semanas después.
@act
Calcula la prima: valor CIF de 40,000 USD, asegurado al 110 %, tasa de 0.35 %.
@sol
Valor asegurado: 44,000 USD. Prima: 44,000 × 0.0035 = 154 USD.
@quiz
? ¿Qué es la avería gruesa?
* Una contribución proporcional de todos los dueños de la carga a los gastos para salvar la expedición
- Un tipo de contenedor
- Un impuesto aduanero
> Se cobra aunque tu mercancía no se haya dañado.
?n Valor CIF 40,000 USD asegurado al 110 % con tasa de 0.35 %. ¿Prima en USD? | 154 | 0.5 | USD
> 44,000 × 0.0035.
?v La responsabilidad de los transportistas por daños suele estar limitada.
> Por eso se contrata seguro de carga.
? ¿Qué suele excluir un seguro de carga?
- Un incendio en el buque
* El embalaje inadecuado
- La colisión del buque
> También el vicio propio y la demora.
?f Puedes avisar a la aseguradora de un daño cuando quieras, sin plazo.
> Hay que avisar de inmediato y dentro de los plazos.
@res
- El seguro de carga protege tu mercancía más allá de la responsabilidad limitada del transportista.
- Hay pólizas por embarque y abiertas.
- La cobertura amplia cubre más que las limitadas.
- Se asegura típicamente CIF + 10 %.
- La avería gruesa obliga a contribuir aunque tu carga esté bien.
@glos seguro de carga; avería gruesa; valor asegurado; vicio propio; póliza abierta
`);

C("10.10", `
@sit Marisol quiere tener sus licuadoras para el Buen Fin. ¿Cuándo debe pedirlas? Necesita una línea de tiempo realista.
@obj
- Estimar los tiempos de cada etapa de una importación.
- Construir una línea de tiempo con colchón.
- Identificar temporadas que alargan los plazos.
@exp
## Tiempos típicos (estimados)
| Etapa | Asia por barco | EE. UU. por camión | Aéreo |
|---|---|---|---|
| Negociación y anticipo | 1 a 2 semanas | Días | Días |
| Producción | 2 a 6 semanas (si no hay inventario) | Días (si hay inventario) | Según el producto |
| Inspección y saldo | 2 a 5 días | — | — |
| Traslado al puerto y embarque | 5 a 10 días | 1 a 2 días a la frontera | 1 a 3 días |
| Tránsito internacional | 18 a 35 días | 1 a 3 días | 1 a 5 días |
| Despacho y liberación | 3 a 7 días | 1 a 2 días | 1 a 3 días |
| Traslado nacional | 1 a 4 días | 1 a 2 días | 1 a 2 días |

## Temporadas críticas
- **Año Nuevo chino** (enero o febrero): las fábricas cierran 2 a 4 semanas y tardan en recuperar el ritmo.
- **Temporada alta de fletes** (agosto a octubre): menos espacio y más caro.
- **Fin de año** en México: cierres administrativos, más carga en las aduanas.
- **Feriados** en el país de origen (por ejemplo, la «semana dorada» de octubre en China).

## La línea de tiempo con colchón
1. Define la **fecha en que necesitas vender**.
2. Resta el tiempo de **preparación** en tu bodega (etiquetado, distribución).
3. Resta los tiempos de cada etapa.
4. Agrega un **colchón** de 15 % a 25 %.
5. Esa es tu **fecha límite de pedido**.
> Planea hacia atrás desde la fecha de venta y con colchón. La mercancía que llega tarde para la temporada vale menos.
@legal
No hay plazos legales para el transporte; sí los hay para el despacho, el almacenaje y el abandono (Ley Aduanera, art. 29) y para la vigencia de permisos y certificados.
@diag D12
@ej
**Marisol planea para el Buen Fin (mediados de noviembre).**
1. Necesita la mercancía en su bodega el 31 de octubre.
2. Etapas: negociación 7 días, producción 30, inspección 4, embarque 7, navegación 28, despacho 6, nacional 2 = 84 días.
3. Colchón de 20 %: ≈ 101 días.
4. Fecha límite de pedido: alrededor del 22 de julio.
5. Además, como agosto a octubre es temporada alta, reserva el espacio en el buque con anticipación.
@herr C14
@prac
Pide al proveedor la fecha de término de producción por escrito y da seguimiento semanal. Un retraso en producción se descubre tarde si no preguntas.
@err
- Planear sin colchón.
- Olvidar el Año Nuevo chino.
- Contar solo el tiempo de navegación.
@act
Con la calculadora C14, calcula la fecha límite de pedido si necesitas la mercancía en 90 días con un colchón de 15 %.
@sol
Depende de las etapas que ingreses. Lo importante: si la suma de etapas más el colchón supera los 90 días, debes pedir ya o reducir alguna etapa (por ejemplo, producto en inventario o envío aéreo parcial).
@quiz
? ¿Qué temporada cierra fábricas en China por varias semanas?
* El Año Nuevo chino
- La Navidad mexicana
- El verano europeo
> Ocurre entre enero y febrero.
? ¿Cuánto suele durar el tránsito marítimo de Asia al Pacífico mexicano?
- 1 a 2 días
* 18 a 35 días
- 6 meses
> Varía por ruta, escalas y temporada.
?v Conviene planear la importación hacia atrás desde la fecha de venta.
> Y agregar un colchón.
?n Si las etapas suman 84 días y agregas un colchón de 20 %, ¿cuántos días debes planear (redondeado hacia arriba)? | 101 | 1 | días
> 84 × 1.2 = 100.8.
?f El tiempo total de una importación desde China es solo el tiempo de navegación.
> Incluye producción, embarque, despacho y traslado.
@res
- Una importación desde Asia por barco puede tomar de 2 a 3 meses en total.
- Desde EE. UU. por camión, días o pocas semanas.
- El Año Nuevo chino y la temporada alta alargan los plazos.
- Planea hacia atrás con un colchón de 15 % a 25 %.
- Da seguimiento semanal a la producción.
@glos tiempo de tránsito; Año Nuevo chino; colchón de tiempo
`);

Q("M10", `
? ¿Qué capacidad útil aproximada tiene un contenedor de 20 pies?
* 28 m³
- 58 m³
- 5 m³
> El de 40 pies tiene unos 58 m³.
?v En carga aérea se cobra el mayor entre el peso real y el volumétrico.
> Es el peso cobrable.
? ¿Qué cruce terrestre concentra el mayor valor de comercio con EE. UU.?
* Nuevo Laredo
- Ciudad Hidalgo
- Progreso
> Con varios puentes, incluido el del Comercio Mundial.
? ¿Qué cubre la avería gruesa?
- El IVA
* Los gastos extraordinarios para salvar la expedición, repartidos entre los dueños de la carga
- El almacenaje en el puerto
> Se cobra aunque tu carga no se dañe.
?f El transporte multimodal usa un solo modo de transporte.
> Combina varios modos.
`);
