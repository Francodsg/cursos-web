registrarModulo({
  id: 23, nivel: 6, quizMin: 25,
  titulo: "Cómo gana dinero NVIDIA",
  desc: "Aprendemos a leer los números de NVIDIA como lo hace un analista: qué dice su informe anual, de qué segmentos vienen sus ingresos, cómo crecieron de 2016 a 2026, por qué su margen es tan alto, qué vende además de chips y quiénes son sus clientes.",
  objetivos: ["Leer las partes principales de un informe anual 10-K.", "Interpretar los ingresos por segmento y por mercado.", "Calcular crecimientos y márgenes.", "Explicar las fuentes de ingresos más allá de los chips.", "Analizar el riesgo de concentración de clientes."],
  actividad: { min: 50, titulo: "Estado de resultados simplificado",
    texto: "Con los datos del año fiscal 2025 de NVIDIA (en millones de dólares): ingresos 130.497; costo de ventas 32.639; investigación y desarrollo 12.914; gastos de venta, generales y administrativos 3.491. Calcula paso a paso la utilidad bruta, el margen bruto, la utilidad de operación y el margen de operación. Después compáralos con el año fiscal 2023 (ingresos 26.974; costo de ventas 11.618; I+D 7.339; gastos generales 2.440; más un cargo de 1.353 por la cancelación de la compra de Arm).",
    pasos: ["Utilidad bruta = ingresos − costo de ventas.", "Margen bruto = utilidad bruta ÷ ingresos × 100.", "Utilidad de operación = utilidad bruta − I+D − gastos generales (− otros cargos).", "Margen de operación = utilidad de operación ÷ ingresos × 100.", "Escribe qué cambió entre los dos años y por qué."],
    solucion: "AF 2025: utilidad bruta = 130.497 − 32.639 = 97.858 (margen bruto ≈ 75,0 %). Utilidad de operación = 97.858 − 12.914 − 3.491 = 81.453 (margen ≈ 62,4 %). AF 2023: utilidad bruta = 26.974 − 11.618 = 15.356 (≈ 56,9 %); operación = 15.356 − 7.339 − 2.440 − 1.353 = 4.224 (≈ 15,7 %). Los ingresos se multiplicaron casi por 5 mientras los gastos de I+D y generales crecieron mucho menos: por eso el margen de operación se cuadruplicó. Además, el negocio de centros de datos tiene márgenes más altos que el de juegos, y en 2023 hubo cargos por inventario y por Arm." },
  lecciones: [
["23.1", "Leer un informe anual (10-K) sin miedo", 45, true, `
? Si quisieras saber de verdad cuánto gana NVIDIA, ¿dónde buscarías?
> Explicar qué es un informe 10-K y qué contiene.
> Identificar el estado de resultados, el balance y el flujo de efectivo.
> Reconocer qué es el año fiscal de NVIDIA.
## La obligación de informar
Las empresas que cotizan en la bolsa de EE. UU. deben publicar sus resultados ante la **SEC** (la Comisión de Bolsa y Valores): un informe **trimestral** (10-Q) y uno **anual** (10-K), auditado por una firma independiente. Son documentos públicos y gratuitos (en el sitio EDGAR de la SEC y en la página de relación con inversionistas de cada empresa). Además, cada trimestre las empresas presentan sus resultados en una **conferencia** con analistas.
## Qué contiene un 10-K
- **Negocio:** qué hace la empresa, sus productos, mercados, competidores y empleados.
- **Factores de riesgo:** todo lo que podría salir mal (competencia, dependencia de proveedores como TSMC, regulación, geopolítica…). Es una de las secciones más interesantes.
- **Análisis de la administración** (MD&A): explicación de los resultados y sus causas.
- **Estados financieros** auditados y sus notas.
## Los tres estados financieros
- **Estado de resultados:** cuánto vendió la empresa (**ingresos**), cuánto le costó producir lo que vendió (**costo de ventas**), la **utilidad bruta**, los **gastos de operación** (investigación y desarrollo, ventas, administración), la **utilidad de operación**, los impuestos y la **utilidad neta** (lo que finalmente ganó).
- **Balance general:** lo que la empresa **tiene** (activos: efectivo, inventarios, fábricas…), lo que **debe** (pasivos) y lo que pertenece a los accionistas (capital).
- **Flujo de efectivo:** cuánto dinero **entró y salió** realmente por la operación, las inversiones y el financiamiento. Una empresa puede tener utilidades contables y aun así quedarse sin efectivo; por eso este estado importa.
## El año fiscal de NVIDIA
El **año fiscal** de NVIDIA no coincide con el calendario: termina el **último domingo de enero**. Así, el **año fiscal 2025** fue de finales de enero de 2024 a finales de enero de 2025. Es fácil confundirse: cuando una noticia dice «NVIDIA vendió 130.000 millones en su año fiscal 2025», se refiere sobre todo a lo vendido durante el año calendario 2024. Otras empresas tienen años fiscales distintos (Apple termina en septiembre; Microsoft, en junio).
## Cifras según los principios contables y «ajustadas»
Los estados financieros se preparan con los **principios contables** de EE. UU. (GAAP). Muchas empresas, incluida NVIDIA, también publican cifras **no GAAP** («ajustadas»), que excluyen, por ejemplo, el costo de las acciones que se dan a los empleados o algunos cargos extraordinarios. Son útiles, pero siempre hay que saber cuál se está mirando.
! Informe 10-K | Informe anual auditado que las empresas que cotizan en EE. UU. presentan ante la SEC, con la descripción del negocio, los factores de riesgo, el análisis de la administración y los estados financieros: estado de resultados, balance y flujo de efectivo. El año fiscal de NVIDIA termina a finales de enero.
@ En nuestra historia, las ventas de la «RTX Ejemplo» aparecerían en el 10-K dentro del segmento de mercado Gaming, sin un número propio: las empresas casi nunca informan las ventas de cada producto.
# El 10-K de NVIDIA | NVIDIA presentó su informe anual 10-K del año fiscal 2025 (terminado el 26 de enero de 2025) a finales de febrero de 2025. Indica ingresos de 130.497 millones de dólares, utilidad neta de 72.880 millones y unos 36.000 empleados. | NVIDIA, formulario 10-K del año fiscal 2025, SEC (EDGAR).
% El estado de resultados de NVIDIA, año fiscal 2025 | Año fiscal terminado el 26 de enero de 2025 | NVIDIA, 10-K (millones de USD, GAAP)
| Concepto | Monto |
| Ingresos | 130.497 |
| Costo de ventas | 32.639 |
| Utilidad bruta | 97.858 |
| Investigación y desarrollo | 12.914 |
| Ventas, generales y administrativos | 3.491 |
| Utilidad de operación | 81.453 |
| Utilidad neta | 72.880 |
~ «El año fiscal 2025 es el año 2025.» El de NVIDIA abarca casi todo 2024.
~ «Utilidad bruta y utilidad neta son lo mismo.» De la bruta se restan gastos, impuestos y otros conceptos.
~ «Los informes financieros son secretos.» Los de las empresas que cotizan en bolsa son públicos.
* Con la tabla, calcula el margen bruto y el margen neto (utilidad neta ÷ ingresos) de NVIDIA en el año fiscal 2025. | Margen bruto: 97.858 ÷ 130.497 ≈ 75,0 %. Margen neto: 72.880 ÷ 130.497 ≈ 55,8 %. Es decir, de cada dólar vendido, unos 56 centavos fueron utilidad neta.
N: Con ingresos de 130.497 y utilidad neta de 72.880 millones, ¿cuál es el margen neto en %? (redondea a un decimal) | 55,8 | 1 | % | 72.880 ÷ 130.497 × 100 ≈ 55,8 %.
Q: ¿Qué es un 10-K? | Un tipo de GPU | *El informe anual auditado que se presenta ante la SEC | Un impuesto | Una acción | Es público y gratuito.
Q: ¿Cuándo termina el año fiscal de NVIDIA? | El 31 de diciembre | *El último domingo de enero | En junio | En septiembre | El año fiscal 2025 terminó el 26 de enero de 2025.
VF: El estado de flujo de efectivo muestra cuánto dinero entró y salió realmente de la empresa. | V | Complementa al estado de resultados.
Q: ¿Qué sección del 10-K describe todo lo que podría salir mal? | Estado de resultados | *Factores de riesgo | Balance | Notas de prensa | Incluye competencia, proveedores y regulación.
= Las empresas que cotizan en EE. UU. publican 10-K (anual) y 10-Q (trimestral).
= El 10-K incluye negocio, riesgos, análisis y estados financieros auditados.
= Estado de resultados, balance y flujo de efectivo cuentan historias distintas.
= El año fiscal de NVIDIA termina a finales de enero.
= Hay cifras GAAP y ajustadas: hay que saber cuál se mira.
& 10-K, SEC, estado de resultados, balance general, flujo de efectivo, año fiscal, GAAP, utilidad neta
`],
["23.2", "Segmentos: Data Center, Gaming, Professional Visualization, Automotive, OEM", 45, true, `
? De cada 100 dólares que gana NVIDIA, ¿cuántos vienen de los videojuegos?
> Identificar los mercados en que NVIDIA divide sus ingresos.
> Diferenciar los segmentos de mercado de los segmentos contables.
> Interpretar el peso de cada mercado y su evolución.
## Dos maneras de dividir los ingresos
NVIDIA informa sus ingresos de dos formas:
- **Por segmento contable** (*reportable segments*): **Compute & Networking** (cómputo y redes: GPU de centros de datos, redes, DRIVE, Jetson) y **Graphics** (gráficos: GeForce, tarjetas profesionales, GeForce NOW).
- **Por mercado** (*market platforms*), más útil para entender el negocio:
- **Data Center:** GPU, sistemas y redes para centros de datos (cómputo e IA).
- **Gaming:** GeForce para PC y laptops, chips para la Nintendo Switch, GeForce NOW.
- **Professional Visualization:** tarjetas profesionales (RTX PRO) y software como Omniverse para empresas.
- **Automotive:** chips y software DRIVE para autos y robótica.
- **OEM y otros:** productos varios, incluidos chips vendidos a fabricantes y, en el pasado, chips para minería (CMP).
## El año fiscal 2025
[[segmentos]]
- **Data Center:** 115.186 millones (88 %). Dentro de él, unos 102.000 millones fueron **cómputo** (GPU y sistemas) y unos 13.000 millones **redes** (InfiniBand, Ethernet, cables y tarjetas de red).
- **Gaming:** 11.350 millones (9 %).
- **Professional Visualization:** 1.878 millones (1,4 %).
- **Automotive:** 1.694 millones (1,3 %).
- **OEM y otros:** 389 millones (0,3 %).
## Cómo cambió
Hace pocos años la historia era muy distinta. En el año fiscal **2020**, Gaming fue el segmento más grande (unos 5.500 millones), por encima de Data Center (unos 3.000 millones). Data Center superó a Gaming por primera vez en un **trimestre** de 2020 y en un **año fiscal completo** en el AF 2023; desde entonces lo multiplicó. Hoy NVIDIA es, en sus números, sobre todo una empresa de **centros de datos e IA**.
## ¿Por qué Gaming sigue importando?
- Son más de 10.000 millones al año: por sí solo, sería un negocio enorme.
- Mantiene la marca GeForce y la base de usuarios de CUDA y RTX.
- Muchas tecnologías (DLSS, trazado de rayos, NVENC) nacen o se prueban ahí.
- Diversifica los ingresos ante un posible frenazo de la IA.
## Lo que no se informa
NVIDIA no publica cuánto vende de cada producto (por ejemplo, de la RTX 5090 o de la H100), ni sus márgenes por segmento de mercado. Los analistas los estiman.
! Ingresos por mercado | NVIDIA divide sus ingresos en Data Center, Gaming, Professional Visualization, Automotive y OEM y otros. En el año fiscal 2025, Data Center aportó 115.186 millones de dólares (88 %) y Gaming 11.350 millones (9 %). Hace pocos años Gaming era el mayor; hoy domina la IA.
@ Las ventas de la «RTX Ejemplo» sumarían en Gaming; si una empresa la usara en servidores para IA o render, una parte podría contarse en otros mercados según el producto vendido.
# Data Center supera a Gaming | NVIDIA informó que en el segundo trimestre de su año fiscal 2021 (de mayo a julio de 2020) Data Center fue por primera vez su mayor mercado en un trimestre, con 1.752 millones de dólares frente a 1.654 de Gaming. En un año fiscal completo, Data Center superó a Gaming por primera vez en el AF 2023 (15.005 frente a 9.067 millones). | NVIDIA, comunicados de resultados trimestrales (agosto de 2020) e informes 10-K.
% Ingresos por mercado | Año fiscal 2025 frente a 2024 | NVIDIA, 10-K del año fiscal 2025 (millones de USD)
| Mercado | AF 2024 | AF 2025 | Crecimiento |
| Data Center | 47.525 | 115.186 | +142 % |
| Gaming | 10.447 | 11.350 | +9 % |
| Professional Visualization | 1.553 | 1.878 | +21 % |
| Automotive | 1.091 | 1.694 | +55 % |
| OEM y otros | 306 | 389 | +27 % |
| Total | 60.922 | 130.497 | +114 % |
~ «NVIDIA gana casi todo con los videojuegos.» Gaming aportó el 9 % en el año fiscal 2025.
~ «Data Center son solo GPU.» También incluye redes por más de 13.000 millones.
~ «NVIDIA publica las ventas de cada tarjeta.» Solo informa por mercado y segmento.
* Calcula el porcentaje de cada mercado en el año fiscal 2024 con la tabla y compáralo con 2025. ¿Qué mercado ganó más peso? | AF 2024: Data Center 78 %, Gaming 17 %, ProViz 2,5 %, Automotive 1,8 %, OEM 0,5 %. AF 2025: Data Center 88 %, Gaming 9 %, ProViz 1,4 %, Automotive 1,3 %, OEM 0,3 %. Data Center ganó 10 puntos de participación; Gaming perdió casi la mitad de su peso relativo, aunque creció en dólares.
N: En el año fiscal 2025, Gaming aportó 11.350 de 130.497 millones de dólares. ¿Qué porcentaje es? (redondea a un decimal) | 8,7 | 2 | % | 11.350 ÷ 130.497 × 100 ≈ 8,7 %.
Q: ¿Cuál fue el mercado más grande de NVIDIA en el año fiscal 2025? | Gaming | *Data Center | Automotive | Professional Visualization | Aportó el 88 %.
VF: Dentro de Data Center, NVIDIA informó más de 13.000 millones de dólares de ingresos por redes en el año fiscal 2025. | V | InfiniBand, Ethernet y más.
Q: ¿En qué mercado se cuentan las tarjetas RTX PRO? | Gaming | Data Center | *Professional Visualization | OEM | Junto con software profesional.
Q: ¿Cuáles son los dos segmentos contables de NVIDIA? | Juegos y autos | *Compute & Networking y Graphics | Hardware y software | América y Asia | Se informan además los mercados.
= NVIDIA informa ingresos por segmento contable y por mercado.
= Mercados: Data Center, Gaming, ProViz, Automotive y OEM.
= En el AF 2025, Data Center aportó el 88 % y Gaming el 9 %.
= Data Center incluye cómputo y redes.
= Gaming sigue siendo grande y estratégico, aunque pese menos.
& segmento, Data Center, Gaming, Professional Visualization, Automotive, Compute & Networking, mercado
`],
["23.3", "Evolución de ingresos (años fiscales 2016–2026), con gráfico", 45, true, `
? ¿Cuántas veces creció NVIDIA en diez años, y fue un camino recto?
> Leer la serie de ingresos de NVIDIA de 2016 a 2026.
> Calcular crecimientos anuales y acumulados.
> Relacionar los cambios con hechos de la industria.
## La serie
Ingresos totales por año fiscal (millones de dólares; el año fiscal termina a finales de enero del año indicado):
- **AF 2016:** 5.010
- **AF 2017:** 6.910 — auge de las GTX 10 (Pascal) y primeras GPU para IA.
- **AF 2018:** 9.714 — minería de criptomonedas y centros de datos.
- **AF 2019:** 11.716 — fin del primer auge de minería a finales de 2018.
- **AF 2020:** 10.918 — caída por exceso de inventario tras la minería.
- **AF 2021:** 16.675 — pandemia: juegos en casa, nube, compra de Mellanox (abril de 2020).
- **AF 2022:** 26.914 — segundo auge de minería, escasez y RTX 30.
- **AF 2023:** 26.974 — fin de la minería (Fusión de Ethereum), exceso de inventario en juegos; los centros de datos siguen creciendo.
- **AF 2024:** 60.922 — explosión de la IA generativa (H100).
- **AF 2025:** 130.497 — Hopper a plena producción e inicio de Blackwell.
- **AF 2026:** más de 200.000 (aproximado; consulta el 10-K del año fiscal 2026) — Blackwell y Blackwell Ultra.
## Lo que muestra
- En **nueve años** (AF 2016 a AF 2025), los ingresos se multiplicaron por unas **26 veces**.
- No fue recto: hubo **caídas** (AF 2020) y años **planos** (AF 2023), ligados a la minería y a los inventarios.
- El salto de 2023 en adelante fue de una escala inédita para una empresa tan grande: más del doble dos años seguidos.
## Crecimiento anual compuesto
El **crecimiento anual compuesto** (CAGR) resume un periodo con una sola tasa: «si hubiera crecido igual cada año, ¿cuánto sería?». Fórmula: (valor final ÷ valor inicial)^(1 ÷ años) − 1. De AF 2016 a AF 2025: (130.497 ÷ 5.010)^(1/9) − 1 ≈ 0,44, es decir, alrededor del **44 % anual** durante nueve años.
## ¿Puede seguir así?
Mantener tasas de crecimiento tan altas es cada vez más difícil a medida que la empresa es más grande: duplicar 130.000 millones significa vender 130.000 millones adicionales. El crecimiento futuro depende de la inversión de los grandes clientes en centros de datos, de la competencia y de que la IA genere suficientes ingresos para justificar esas inversiones (lección 26.5).
! Evolución de los ingresos de NVIDIA | De 5.010 millones de dólares en el año fiscal 2016 a 130.497 millones en el AF 2025 (unas 26 veces, un 44 % anual compuesto) y más de 200.000 millones en el AF 2026, con caídas y años planos ligados a la minería y los inventarios, y un salto enorme desde 2023 por la IA.
@ En nuestra historia, si la «RTX Ejemplo» vendiera 3 millones de unidades a unos 400 dólares para NVIDIA, sumaría 1.200 millones: alrededor del 10 % de Gaming, pero menos del 1 % de los ingresos totales.
# La explosión de 2023 | En mayo de 2023, NVIDIA pronosticó ingresos de unos 11.000 millones de dólares para el trimestre siguiente, muy por encima de lo que esperaban los analistas (unos 7.000 millones), por la demanda de GPU para IA generativa. Al día siguiente su capitalización se acercó al billón de dólares. | Comunicado de resultados de NVIDIA (24 de mayo de 2023) y cobertura de prensa financiera.
% Ingresos de NVIDIA por año fiscal | 2016–2025 (AF 2026 aproximado) | NVIDIA, informes 10-K (millones de USD)
| Año fiscal | Ingresos | Cambio |
| 2016 | 5.010 | — |
| 2017 | 6.910 | +38 % |
| 2018 | 9.714 | +41 % |
| 2019 | 11.716 | +21 % |
| 2020 | 10.918 | −7 % |
| 2021 | 16.675 | +53 % |
| 2022 | 26.914 | +61 % |
| 2023 | 26.974 | 0 % |
| 2024 | 60.922 | +126 % |
| 2025 | 130.497 | +114 % |
| 2026 | más de 200.000 (aprox.) | más de +50 % |
~ «NVIDIA siempre creció.» Tuvo una caída en el AF 2020 y un año plano en el AF 2023.
~ «El crecimiento del 100 % anual puede durar para siempre.» Es cada vez más difícil a medida que la empresa crece.
~ «Año fiscal y año calendario coinciden.» El AF de NVIDIA termina en enero.
* Calcula cuántas veces se multiplicaron los ingresos entre el AF 2016 y el AF 2025, y entre el AF 2023 y el AF 2025. ¿Qué periodo fue más impresionante en proporción al tiempo? | AF 2016 → 2025: 130.497 ÷ 5.010 ≈ 26 veces en 9 años. AF 2023 → 2025: 130.497 ÷ 26.974 ≈ 4,8 veces en solo 2 años. Proporcionalmente, el segundo periodo fue mucho más rápido.
N: ¿Cuántas veces se multiplicaron los ingresos de NVIDIA del AF 2016 (5.010) al AF 2025 (130.497)? (redondea a entero) | 26 | 2 | veces | 130.497 ÷ 5.010 ≈ 26.
Q: ¿Qué pasó con los ingresos de NVIDIA en el año fiscal 2020? | Se duplicaron | *Cayeron un 7 % | Se triplicaron | No cambiaron | Por exceso de inventario tras la minería.
VF: Los ingresos del AF 2023 fueron casi iguales a los del AF 2022. | V | 26.974 frente a 26.914 millones.
Q: ¿Qué impulsó el salto de ingresos del AF 2024? | La minería | *La IA generativa y la demanda de GPU H100 | Las consolas | Los celulares | Más del doble en un año.
Q: ¿Qué mide el crecimiento anual compuesto (CAGR)? | El precio de la acción | *La tasa anual que, repetida cada año, lleva del valor inicial al final | El número de empleados | La inflación | Resume un periodo con una sola tasa.
= Los ingresos pasaron de 5.010 millones (AF 2016) a 130.497 millones (AF 2025).
= Crecieron unas 26 veces, alrededor del 44 % anual compuesto.
= Hubo caídas y años planos por la minería y los inventarios.
= Desde 2023 la IA generativa duplicó los ingresos dos años seguidos.
= Crecer igual será más difícil a medida que la empresa es más grande.
& ingresos, crecimiento anual compuesto, CAGR, año fiscal, Hopper, minería, IA generativa
`],
["23.4", "Margen bruto: por qué es tan alto", 40, false, `
? ¿Cómo puede una empresa que vende hardware tener márgenes parecidos a los de una empresa de software?
> Calcular el margen bruto y compararlo entre empresas.
> Explicar las razones del alto margen de NVIDIA.
> Analizar qué podría reducirlo.
## El margen bruto de NVIDIA
El **margen bruto** (lección 15.5) de NVIDIA fue:
- **AF 2023:** 56,9 % (con cargos por inventario).
- **AF 2024:** 72,7 %.
- **AF 2025:** 75,0 %.
En algunos trimestres de 2024 superó el 78 %. En el AF 2026 bajó temporalmente por los costos de arranque de Blackwell y por el cargo relacionado con la H20 (lección 14.2), y la empresa indicó que esperaba volver a niveles de alrededor del 70–75 %.
## Para comparar
- **Intel:** alrededor del 30–40 % en 2024 (con pérdidas).
- **AMD:** alrededor del 50 % (sin ajustes) en 2024.
- **TSMC:** alrededor del 56 % en 2024.
- **Apple:** alrededor del 46 % (año fiscal 2024).
- Empresas de software maduras: 70–85 %.
Un margen de 75 % significa que, de cada 100 dólares de ventas, solo unos 25 se gastan en fabricar lo vendido (chips de TSMC, memoria HBM, empaquetado, componentes de los sistemas, garantías).
## Por qué es tan alto
- **Demanda mayor que la oferta:** en 2023–2025, los clientes pagaban lo que fuera por conseguir GPU.
- **Poca competencia efectiva** en aceleradores de IA de alto nivel.
- **Valor para el cliente:** para una empresa de IA, una GPU es una máquina que genera ingresos; si una GPU de NVIDIA produce más tokens por dólar que la alternativa, vale la pena pagar más.
- **Software incluido:** CUDA, bibliotecas, drivers y herramientas que el cliente no paga por separado pero que encarecen el valor del sistema.
- **Modelo fabless:** no carga con fábricas; paga a TSMC por oblea y vende el resultado muy por encima.
- **Sistemas completos:** al vender racks con redes y software, captura más del valor total.
## Qué podría reducirlo
- **Competencia** de AMD y de los chips propios de las nubes, que obligue a bajar precios.
- **Costos crecientes:** HBM, empaquetado CoWoS-L y racks enfriados por líquido son caros; los sistemas completos tienen más componentes de terceros.
- **Fin de la escasez:** si la oferta supera a la demanda, el poder de precio baja.
- **Cargos** por inventario o por restricciones de exportación.
- **Mezcla de productos:** si crecen más los productos de menor margen (como GeForce o ciertos sistemas), el promedio baja.
! Margen bruto de NVIDIA | Alrededor del 75 % en el año fiscal 2025, muy por encima de otras empresas de hardware y cercano al del software. Se explica por la demanda mayor que la oferta, la poca competencia efectiva, el valor que genera para el cliente, el software incluido y el modelo fabless.
@ La «RTX Ejemplo», una tarjeta de juegos, deja a NVIDIA (en nuestra historia) un margen menor que una GPU de centro de datos. Por eso, cuando la capacidad de TSMC es escasa, a NVIDIA le conviene priorizar los chips de IA.
# El margen de NVIDIA | Según sus informes 10-K, el margen bruto (GAAP) de NVIDIA fue del 56,9 % en el año fiscal 2023, del 72,7 % en el AF 2024 y del 75,0 % en el AF 2025. La empresa explicó el aumento por la mayor proporción de ventas de Data Center. | NVIDIA, informes 10-K de los años fiscales 2023, 2024 y 2025.
% Márgenes brutos comparados (aproximados) | 2024 | Informes anuales de cada empresa (GAAP, años fiscales cercanos a 2024)
| Empresa | Margen bruto aproximado |
| NVIDIA (AF 2025) | 75 % |
| TSMC | 56 % |
| AMD | 49 % |
| Apple (AF 2024) | 46 % |
| Intel | 33 % |
~ «Un margen alto significa que NVIDIA no gasta.» Gasta muchísimo en investigación y desarrollo, que no entra en el costo de ventas.
~ «Todas las empresas de chips tienen márgenes parecidos.» Varían de alrededor del 30 % al 75 %.
~ «El margen alto es permanente.» Depende de la competencia, la escasez y los costos.
* Si NVIDIA vende un sistema en 3.000.000 de dólares con un margen bruto del 72 %, ¿cuánto le costó fabricarlo? ¿Y si el margen bajara al 65 %? | Con 72 %: costo = 3.000.000 × 0,28 = 840.000 dólares. Con 65 %: 3.000.000 × 0,35 = 1.050.000 dólares. La utilidad bruta por sistema bajaría de 2.160.000 a 1.950.000 dólares.
N: Si los ingresos son 100 y el costo de ventas 25, ¿cuál es el margen bruto en %? | 75 | 0 | % | (100 − 25) ÷ 100 × 100 = 75 %.
Q: ¿Cuál fue aproximadamente el margen bruto de NVIDIA en el año fiscal 2025? | 30 % | 50 % | *75 % | 95 % | Según su 10-K.
VF: El margen bruto de NVIDIA es muy superior al de Intel y AMD. | V | Intel rondó el 33 % y AMD el 49 % en 2024.
Q: ¿Cuál de estas NO es una razón del alto margen de NVIDIA? | Demanda mayor que la oferta | Software incluido | Poca competencia efectiva | *Tener muchas fábricas propias | NVIDIA es fabless.
Q: ¿Qué podría reducir el margen de NVIDIA? | Más escasez de GPU | *Más competencia y costos crecientes de HBM y empaquetado | Menos competidores | Precios más altos | También el fin de la escasez.
= El margen bruto de NVIDIA pasó de 56,9 % (AF 2023) a 75 % (AF 2025).
= Es mucho mayor que el de Intel, AMD, TSMC o Apple.
= Se debe a la demanda, la poca competencia, el valor para el cliente y el software.
= El modelo fabless y la venta de sistemas completos ayudan.
= La competencia, los costos y el fin de la escasez podrían reducirlo.
& margen bruto, costo de ventas, poder de precio, fabless, mezcla de productos, escasez
`],
["23.5", "Chips, sistemas, redes, software y nube (AI Enterprise, DGX Cloud)", 40, false, `
? ¿NVIDIA solo vende chips, o vende algo más?
> Identificar las distintas fuentes de ingresos de NVIDIA.
> Explicar la estrategia de vender sistemas completos.
> Describir el negocio de software y servicios.
## De chips a «fábricas de IA»
Durante décadas, NVIDIA vendió sobre todo **chips** (a marcas de tarjetas y a fabricantes de computadoras). Hoy vende en varios niveles:
- **Chips y tarjetas:** GPU GeForce para las marcas socias, tarjetas profesionales, GPU para servidores.
- **Placas y sistemas:** placas HGX con 8 GPU, servidores DGX y racks completos como el GB200 NVL72 (lección 16.5), que integran GPU, CPU Grace, NVLink, redes y refrigeración.
- **Redes:** desde la compra de **Mellanox** (2020), NVIDIA vende tarjetas de red (ConnectX), procesadores de datos (BlueField), conmutadores InfiniBand (Quantum) y Ethernet (Spectrum-X), y cables. En el año fiscal 2025 las redes aportaron unos **13.000 millones** de dólares.
- **Software:** licencias de **NVIDIA AI Enterprise** (un conjunto de software y soporte para empresas que usan IA en producción, con un precio de lista anunciado de unos 4.500 dólares por GPU al año), Omniverse Enterprise, vGPU, DRIVE y otros.
- **Servicios en la nube:** **DGX Cloud** (2023), que ofrece sistemas de NVIDIA alojados en las nubes de sus socios; GeForce NOW para jugadores.
- **Microservicios NIM:** modelos de IA empaquetados para ejecutarse fácilmente en GPU de NVIDIA.
## Por qué vender el sistema completo
- **Más ingresos por cliente:** en lugar de solo la GPU, NVIDIA cobra también la CPU, la red y el software.
- **Mejor rendimiento:** al diseñar todo junto (chip, conexión, red, software), el sistema rinde más que una suma de piezas de distintas marcas.
- **Menos competencia:** es más difícil para un rival competir contra un sistema completo que contra una sola pieza.
- **Riesgo:** depende de más proveedores (memoria, cables, refrigeración, fabricantes como Foxconn o Quanta) y los sistemas complejos pueden tener problemas de arranque, como ocurrió con los primeros racks de Blackwell.
## La tensión con los socios
Al vender sistemas y servicios en la nube, NVIDIA compite en parte con **sus propios clientes**: los fabricantes de servidores (Dell, HPE, Supermicro) y las nubes (AWS, Azure, Google). Por eso suele hacerlo **a través** de ellos: los sistemas DGX se venden con socios y DGX Cloud funciona dentro de las nubes de sus socios. Es un equilibrio delicado.
## ¿Cuánto pesa el software?
NVIDIA dijo en 2024 que su negocio de software y servicios se acercaba a una tasa anual de unos 2.000 millones de dólares: todavía pequeño frente a los ingresos totales, pero creciente y con márgenes muy altos. Su software más importante, CUDA, es **gratuito**: su valor está en que hace más valiosas las GPU.
! Fuentes de ingresos de NVIDIA | Chips y tarjetas, placas y sistemas completos (HGX, DGX, NVL72), redes (unos 13.000 millones de dólares en el AF 2025), software empresarial (AI Enterprise, Omniverse) y servicios en la nube (DGX Cloud, GeForce NOW). Vender el sistema completo da más ingresos y mejor rendimiento, pero añade complejidad y tensiones con los socios.
@ Por la «RTX Ejemplo», NVIDIA (en nuestra historia) cobra el chip y la memoria a las marcas socias. Pero en un centro de datos, por cada GPU vende también una parte de una CPU Grace, cables, conmutadores y una licencia de software.
# DGX Cloud | NVIDIA presentó DGX Cloud en marzo de 2023: acceso por suscripción a supercomputadoras de IA de NVIDIA alojadas en las nubes de Oracle, Microsoft Azure, Google Cloud y otros socios, con su software incluido. | Comunicado de NVIDIA, GTC (21 de marzo de 2023).
% Qué vende NVIDIA en centros de datos | 2025 | NVIDIA, 10-K del AF 2025 y comunicados
| Línea | Ejemplos |
| GPU y sistemas | H100, H200, B200, HGX, DGX, GB200 NVL72 |
| CPU | Grace |
| Redes | ConnectX, BlueField, InfiniBand Quantum, Spectrum-X |
| Software | NVIDIA AI Enterprise, NIM, Omniverse |
| Nube | DGX Cloud |
~ «CUDA se vende muy caro.» CUDA es gratuito; su valor está en hacer más útiles las GPU.
~ «NVIDIA solo vende chips.» Vende sistemas, redes, software y servicios.
~ «Las redes son un negocio menor.» Aportaron unos 13.000 millones en el AF 2025.
* Calcula cuánto pagaría una empresa al año por NVIDIA AI Enterprise para 1.000 GPU con el precio de lista de unos 4.500 dólares por GPU. ¿Por qué crees que muchas empresas lo pagan si CUDA es gratis? | 1.000 × 4.500 = 4,5 millones de dólares al año. Lo pagan por el soporte empresarial, la seguridad, las actualizaciones garantizadas y las herramientas listas para usar IA en producción, que reducen riesgos y tiempo de sus equipos.
Q: ¿Qué empresa compró NVIDIA en 2020 que le dio su negocio de redes? | Arm | *Mellanox | Cisco | 3dfx | Por unos 7.000 millones de dólares.
Q: ¿Qué es DGX Cloud? | Un videojuego | *Un servicio de supercomputadoras de NVIDIA alojadas en nubes de socios | Una GPU de juegos | Un monitor | Se lanzó en 2023.
VF: CUDA se distribuye de forma gratuita. | V | Su valor está en hacer más valiosas las GPU.
Q: ¿Cuál es una ventaja de vender sistemas completos? | Menos ingresos | *Más ingresos por cliente y mejor rendimiento al diseñar todo junto | Menos proveedores | Más competencia | También reduce la competencia por piezas.
Q: ¿Por qué NVIDIA vende DGX Cloud dentro de las nubes de sus socios? | Porque no tiene dinero | *Para no competir de frente con sus propios clientes | Porque es obligatorio | Porque es más barato | Es un equilibrio delicado.
= NVIDIA vende chips, sistemas, redes, software y servicios.
= Las redes de Mellanox aportaron unos 13.000 millones en el AF 2025.
= El software empresarial y DGX Cloud crecen, aunque todavía pesan poco.
= Vender el sistema completo da más ingresos y control, con más complejidad.
= Debe equilibrar su relación con socios que también son competidores.
& sistema completo, DGX, HGX, redes, Mellanox, NVIDIA AI Enterprise, DGX Cloud, NIM
`],
["23.6", "Los clientes: hiperescaladores y concentración de clientes", 40, false, `
? ¿Qué pasaría con NVIDIA si sus tres o cuatro mayores clientes dejaran de comprar?
> Identificar a los principales clientes de NVIDIA.
> Explicar qué es un hiperescalador.
> Analizar el riesgo de concentración de clientes.
## Clientes directos e indirectos
NVIDIA distingue entre:
- **Clientes directos:** quienes le compran directamente: fabricantes de servidores y sistemas (como Foxconn, Quanta, Wistron, Dell, HPE, Supermicro), marcas socias de tarjetas y distribuidores.
- **Clientes indirectos:** quienes compran los productos a través de esos intermediarios: las grandes nubes, empresas de internet, empresas de IA y otras.
## Los hiperescaladores
Un **hiperescalador** (*hyperscaler*) es una empresa con centros de datos gigantes que opera a escala mundial: **Amazon (AWS)**, **Microsoft (Azure)**, **Google (Google Cloud)**, **Meta** y **Oracle**, entre otros. Usan GPU para sus propios servicios (buscadores, redes sociales, asistentes de IA) y para **rentarlas** a otras empresas. NVIDIA ha indicado que los grandes proveedores de nube representan alrededor de la **mitad** de sus ingresos de Data Center.
Además, crecieron otros compradores enormes: empresas de IA como **OpenAI** y **xAI**, nubes especializadas como **CoreWeave**, empresas de internet de otros países y proyectos de gobiernos («IA soberana»).
## La concentración
En su 10-K del año fiscal 2025, NVIDIA informó que **tres clientes directos** representaron cada uno alrededor del **11–12 %** de sus ingresos totales (sin nombrarlos), y que algunos clientes indirectos representan también una parte muy grande a través de ellos. En otras palabras, unos pocos compradores explican una parte enorme de las ventas.
## Por qué es un riesgo
- Si uno de esos clientes **reduce** sus compras (por ejemplo, porque ya construyó suficiente o porque cambia de estrategia), los ingresos caen mucho.
- Los grandes clientes tienen **poder de negociación**: pueden pedir descuentos o condiciones especiales.
- Varios de ellos **diseñan chips propios** para depender menos de NVIDIA (TPU de Google, Trainium de Amazon, Maia de Microsoft, MTIA de Meta, chips de OpenAI con Broadcom; lección 25.4).
- Su inversión depende de que la IA les dé **ingresos** suficientes.
## Cómo intenta diversificar NVIDIA
- Venderle a **más tipos de clientes**: empresas medianas, gobiernos (IA soberana en Europa, Medio Oriente, Asia y Latinoamérica), nubes especializadas, universidades.
- **Invertir** en clientes y socios (por ejemplo, en nubes especializadas y empresas de IA), lo que algunos critican como «financiamiento circular» (lección 26.5).
- Crecer en otros mercados: autos, robots, PC para IA y software.
! Concentración de clientes | Unos pocos clientes explican una parte muy grande de los ingresos de NVIDIA: en el AF 2025, tres clientes directos aportaron cada uno alrededor del 11–12 %, y los grandes hiperescaladores (AWS, Microsoft, Google, Meta, Oracle) cerca de la mitad de Data Center. Esto da poder de negociación a esos clientes y es un riesgo si reducen sus compras o usan chips propios.
@ La «RTX Ejemplo» se vende a millones de jugadores: un mercado muy diversificado. En cambio, las GPU de centros de datos se venden a unas pocas decenas de clientes gigantes. Gaming es más pequeño, pero menos concentrado.
# Clientes que superan el 10 % | En su 10-K del año fiscal 2025, NVIDIA indicó que las ventas a tres clientes directos (identificados como clientes A, B y C) representaron alrededor del 12 %, 11 % y 11 % de sus ingresos totales, principalmente en el segmento Compute & Networking. | NVIDIA, 10-K del año fiscal 2025, notas de concentración de clientes.
% Tipos de clientes de NVIDIA en centros de datos | 2025 | NVIDIA, 10-K y conferencias de resultados; resumen general
| Tipo | Ejemplos |
| Hiperescaladores | AWS, Microsoft Azure, Google Cloud, Meta, Oracle |
| Empresas de IA | OpenAI, xAI y otras |
| Nubes especializadas en GPU | CoreWeave, Lambda, Nebius |
| Fabricantes de servidores (clientes directos) | Foxconn, Quanta, Wistron, Dell, HPE, Supermicro |
| Gobiernos e IA soberana | Proyectos nacionales en varios países |
~ «NVIDIA vende a millones de empresas por igual.» En centros de datos, unos pocos clientes concentran gran parte de las ventas.
~ «Los clientes grandes siempre comprarán a NVIDIA.» Diseñan sus propios chips para depender menos.
~ «Un cliente directo es quien usa la GPU.» Muchos directos son fabricantes de servidores; los usuarios finales son indirectos.
* Si tres clientes aportan el 12 %, 11 % y 11 % de ingresos de 130.000 millones, ¿cuánto aportan juntos en dinero? Si uno de ellos redujera sus compras a la mitad, ¿cuánto bajarían los ingresos totales en porcentaje? | Juntos: 34 % × 130.000 ≈ 44.200 millones de dólares. Si el de 12 % comprara la mitad, perderían 6 % de los ingresos (unos 7.800 millones), salvo que otros clientes compensaran.
N: Tres clientes aportan el 12 %, 11 % y 11 % de los ingresos. ¿Qué porcentaje suman? | 34 | 0 | % | 12 + 11 + 11 = 34 %.
Q: ¿Qué es un hiperescalador? | Una GPU muy grande | *Una empresa con centros de datos gigantes que opera a escala mundial | Un tipo de monitor | Un fabricante de memoria | AWS, Azure, Google, Meta, Oracle.
VF: NVIDIA indicó que tres clientes directos representaron cada uno más del 10 % de sus ingresos en el AF 2025. | V | Alrededor del 12 %, 11 % y 11 %.
Q: ¿Por qué la concentración de clientes es un riesgo? | Porque los clientes son pequeños | *Porque si uno reduce sus compras los ingresos caen mucho y tienen poder de negociación | Porque no pagan | Porque compran a AMD | Además, diseñan chips propios.
Q: ¿Qué es la «IA soberana»? | IA de un rey | *Proyectos de gobiernos para tener infraestructura de IA propia | Un modelo de lenguaje | Una GPU militar | NVIDIA la impulsa para diversificar clientes.
= NVIDIA tiene clientes directos (fabricantes de servidores) e indirectos (nubes, empresas de IA).
= Los hiperescaladores aportan cerca de la mitad de Data Center.
= En el AF 2025, tres clientes directos aportaron cada uno alrededor del 11–12 %.
= La concentración da poder a los clientes y es un riesgo.
= NVIDIA diversifica con gobiernos, nubes especializadas y nuevos mercados.
& hiperescalador, concentración de clientes, cliente directo, cliente indirecto, IA soberana, CoreWeave, poder de negociación
`]
  ],
  extra: ``
});
