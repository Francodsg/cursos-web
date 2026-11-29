registrarModulo({
  id: 29, nivel: 7, quizMin: 25,
  titulo: "Samsung, TSMC y los socios silenciosos",
  desc: "Dos gigantes asiáticos que casi nadie ve dentro de su tarjeta, pero sin los cuales no existiría: Samsung, el conglomerado que fabrica memoria, celulares, pantallas y chips, y TSMC como negocio. Además, tres socios silenciosos clave: SK hynix, Micron y ASML.",
  objetivos: ["Explicar qué es un chaebol y cómo se organiza Samsung.", "Describir los negocios de Samsung Electronics y su relación con NVIDIA.", "Analizar el negocio de TSMC: clientes, ingresos por nodo y plataforma, y su regla de neutralidad.", "Describir el papel y los resultados de SK hynix, Micron y ASML."],
  actividad: { min: 45, titulo: "Fichas de Samsung, TSMC y un socio silencioso",
    texto: "Llena la ficha de empresa (lección 27.4) para Samsung Electronics y para TSMC, y una ficha breve para SK hynix, Micron o ASML. Después escribe cómo participa cada una en la cadena de la «RTX Ejemplo».",
    pasos: ["Ficha de Samsung Electronics (cuidado: cifras en wones).", "Ficha de TSMC (cifras en dólares taiwaneses y en dólares).", "Ficha breve del socio silencioso elegido.", "Papel de cada una en la «RTX Ejemplo»."],
    solucion: "Samsung Electronics (2024): ingresos de unos 300 billones de wones (unos 220.000 millones de USD); divisiones DX (celulares, televisores, electrodomésticos) y DS (memoria, System LSI, Foundry), más Samsung Display y Harman; presidente Lee Jae-yong; parte del grupo Samsung (chaebol). En la «RTX Ejemplo»: proveedor de GDDR7. TSMC (2024): unos 90.000 millones de USD (2,89 billones de NT$), margen bruto de 56 %; HPC 51 % y smartphones 35 %; 3 nm 18 %, 5 nm 34 %, 7 nm 17 %; fundición pura. En la «RTX Ejemplo»: fabrica y encapsula el chip EX104. SK hynix: líder en HBM; Micron: DRAM y HBM, fábricas en EE. UU. y Asia; ASML: única fabricante de máquinas EUV, que TSMC usa para fabricar el chip." },
  lecciones: [
["29.1", "Samsung: el chaebol y Samsung Electronics", 40, false, `
? ¿Cómo una empresa que empezó vendiendo pescado seco y fideos llegó a fabricar los chips de memoria del mundo?
> Explicar qué es un chaebol.
> Narrar la historia del grupo Samsung y de Samsung Electronics.
> Describir cómo se controla y organiza el grupo.
## Qué es un chaebol
Un **chaebol** es un gran **grupo empresarial familiar** de Corea del Sur: muchas empresas de sectores distintos, controladas por una familia mediante **participaciones cruzadas** (unas empresas del grupo son dueñas de partes de otras). Los chaebol (Samsung, Hyundai, SK, LG y otros) impulsaron el rápido desarrollo industrial de Corea del Sur desde los años sesenta, con apoyo del gobierno. También han sido criticados por concentrar poder económico y por casos de corrupción.
## Historia de Samsung
- **1938:** **Lee Byung-chul** fundó Samsung en Daegu como empresa de comercio (pescado seco, verduras y fideos). El nombre significa «tres estrellas».
- Después de la guerra de Corea, se diversificó en azúcar, textiles, seguros y más.
- **1969:** nació **Samsung Electronics**, que empezó fabricando televisores en blanco y negro.
- **1983:** decidió entrar a los **semiconductores de memoria**; en **1992** se volvió el mayor fabricante de DRAM del mundo.
- **1987:** **Lee Kun-hee** heredó el grupo; en 1993 lanzó la «Nueva Administración» («cambia todo menos a tu esposa e hijos») para pasar de la cantidad a la calidad.
- **2010 en adelante:** con la línea **Galaxy**, Samsung se volvió el mayor vendedor de teléfonos inteligentes del mundo por unidades durante muchos años.
- **2022:** **Lee Jae-yong**, nieto del fundador, se convirtió en presidente del consejo de Samsung Electronics, tras procesos judiciales por corrupción y sucesión.
## El grupo hoy
El grupo Samsung incluye decenas de empresas: **Samsung Electronics** (la más grande), **Samsung Biologics**, **Samsung SDI** (baterías), **Samsung Heavy Industries** (barcos), **Samsung C&T** (construcción y comercio), **Samsung Life Insurance** y otras. Samsung Electronics representa una parte muy grande de la bolsa de Corea del Sur y de sus exportaciones.
## Control
La familia Lee controla el grupo con una participación directa relativamente pequeña, pero a través de una cadena de participaciones: por ejemplo, Samsung C&T y Samsung Life Insurance tienen acciones de Samsung Electronics. Este tipo de estructura permite controlar con menos capital, pero genera debates sobre **gobierno corporativo** y los derechos de los accionistas minoritarios.
## Organización de Samsung Electronics
Samsung Electronics se divide en dos grandes áreas:
- **DX (Device eXperience):** celulares Galaxy, tabletas, PC, televisores, monitores, electrodomésticos y redes.
- **DS (Device Solutions):** semiconductores: **Memoria**, **System LSI** (diseño de chips como los procesadores Exynos y sensores de cámara) y **Foundry** (fabricación por encargo).
Además controla **Samsung Display** (pantallas OLED) y **Harman** (audio y electrónica para autos).
! Chaebol y Samsung | Un chaebol es un grupo empresarial familiar coreano con muchas empresas unidas por participaciones cruzadas. Samsung (1938) creó Samsung Electronics en 1969, entró a la memoria en 1983 y se volvió líder mundial de DRAM en 1992. Hoy se divide en DX (dispositivos) y DS (semiconductores), con Samsung Display y Harman.
@ El celular con el que Ana compró su «RTX Ejemplo» en línea quizá sea un Galaxy de Samsung; la memoria de su tarjeta, también de Samsung; y la pantalla OLED de su televisor, de Samsung Display. Un solo grupo aparece varias veces.
# La entrada a los semiconductores | En febrero de 1983, el fundador Lee Byung-chul anunció desde Tokio la decisión de Samsung de entrar a la industria de semiconductores de memoria; en 1992 Samsung se convirtió en el mayor fabricante de DRAM del mundo, posición que mantuvo durante unas tres décadas. | Historia corporativa de Samsung Electronics.
% Hitos de Samsung | 2025 | Historia corporativa de Samsung
| Año | Hito |
| 1938 | Fundación del grupo Samsung |
| 1969 | Nace Samsung Electronics |
| 1983 | Entra a los semiconductores |
| 1992 | Mayor fabricante de DRAM del mundo |
| 2010 | Primer Galaxy S |
| 2022 | Lee Jae-yong, presidente del consejo |
~ «Samsung es una sola empresa.» Es un grupo de muchas empresas; Samsung Electronics es la mayor.
~ «Samsung solo hace celulares.» También memoria, chips, pantallas, televisores y más.
~ «Controlar un grupo exige tener la mayoría de las acciones.» La familia Lee controla mediante participaciones cruzadas.
* Dibuja un esquema simplificado del grupo Samsung con Samsung Electronics en el centro y al menos cuatro empresas más, y escribe qué hace cada una. | Ejemplo: Samsung Electronics (dispositivos y chips); Samsung Display (pantallas, controlada por Electronics); Samsung SDI (baterías); Samsung C&T (construcción, comercio y accionista clave); Samsung Life Insurance (seguros y accionista de Electronics); Samsung Biologics (medicamentos biológicos).
Q: ¿Qué es un chaebol? | Un tipo de chip | *Un gran grupo empresarial familiar coreano | Un banco japonés | Un plato típico | Samsung, Hyundai, SK y LG son ejemplos.
Q: ¿En qué año entró Samsung a los semiconductores de memoria? | 1938 | 1969 | *1983 | 2010 | En 1992 lideró la DRAM.
VF: Samsung Electronics se divide en las áreas DX (dispositivos) y DS (semiconductores). | V | DS incluye Memoria, System LSI y Foundry.
Q: ¿Quién es el presidente del consejo de Samsung Electronics desde 2022? | Lee Byung-chul | Lee Kun-hee | *Lee Jae-yong | Jay Y. Park | Nieto del fundador.
Q: ¿Cómo controla la familia Lee el grupo Samsung? | Con el 90 % de las acciones | *Mediante una cadena de participaciones cruzadas entre empresas del grupo | Por ley | No lo controla | Permite controlar con menos capital.
= Un chaebol es un grupo familiar coreano con participaciones cruzadas.
= Samsung se fundó en 1938; Samsung Electronics, en 1969.
= Entró a la memoria en 1983 y la lideró desde 1992.
= Samsung Electronics se divide en DX y DS, con Samsung Display y Harman.
= La familia Lee controla el grupo con participaciones cruzadas.
& chaebol, Samsung, Samsung Electronics, participación cruzada, gobierno corporativo, Galaxy, Lee Jae-yong
`],
["29.2", "Samsung: memoria, celulares, pantallas y foundry", 45, true, `
? ¿Qué negocio le deja más dinero a Samsung: los celulares que ves en todas partes o los chips que no ves?
> Interpretar los resultados por negocio de Samsung Electronics.
> Explicar la importancia de la memoria en sus ganancias.
> Describir los retos de Samsung Foundry y de la HBM.
## Los números (2024)
Samsung Electronics informó en 2024 ingresos de unos **300 billones de wones** (unos 220.000 millones de dólares) y una utilidad de operación de unos **32,7 billones de wones**. Recuerda: «billón» en español es un millón de millones.
- **DX (dispositivos):** la mayor parte de los **ingresos** (celulares, televisores, electrodomésticos), pero con márgenes moderados.
- **DS (semiconductores):** menos ingresos que DX, pero en los años buenos de la memoria aporta la mayor parte de las **utilidades**.
- **Samsung Display** y **Harman** aportan el resto.
## La memoria: un negocio de ciclos
Como vimos en la lección 7.6, la memoria tiene **ciclos** muy marcados. En 2023, Samsung tuvo pérdidas enormes en su división de chips por la caída de precios; en 2024 se recuperó. Durante décadas fue el mayor fabricante de **DRAM** y de **NAND** (memoria flash para SSD y celulares) del mundo.
## La HBM, una herida
Samsung llegó **tarde y con dificultades** a la memoria **HBM3E** para NVIDIA: durante 2024 y parte de 2025 se informó que sus productos no pasaban las pruebas de calificación de NVIDIA, mientras **SK hynix** se convertía en el principal proveedor. En algunos trimestres de 2025, SK hynix llegó a superar a Samsung en ingresos por memoria DRAM, algo sin precedentes. Samsung reorganizó su división de chips, cambió directivos y se concentró en HBM4 y en recuperar su posición. En 2025 se informó que empezó a suministrar HBM3E a algunos clientes y que avanzaba con HBM4.
## Celulares y pantallas
- **Galaxy:** Samsung compite con Apple en teléfonos de gama alta (Galaxy S, plegables Z Fold y Z Flip) y vende muchos modelos de gama media y baja (Galaxy A). Usa chips propios (**Exynos**) en algunos modelos y **Snapdragon** de Qualcomm en otros.
- **Samsung Display:** gran fabricante de pantallas **OLED**, incluidas muchas de los iPhone. Es a la vez proveedor y competidor de Apple.
## Samsung Foundry
**Samsung Foundry** fabrica chips para otros (lección 12.7): fue la primera con transistores GAA (3 nm, 2022), fabricó las GPU RTX 30 de NVIDIA (8 nm) y chips para Qualcomm, Google y otros. Pero ha tenido problemas de rendimiento y pérdidas, y una parte de sus clientes se fue a TSMC. En **julio de 2025** anunció un contrato de unos **16.500 millones de dólares** con **Tesla** para fabricar sus chips de IA en Texas, un impulso importante.
## Relación con NVIDIA
- **Proveedor** de memoria GDDR6, GDDR7 y, con dificultades, HBM.
- **Fundición** de las RTX 30 (8 nm) y posible fundición futura.
- **Cliente** de GPU para sus propios proyectos de IA y fábricas inteligentes.
- **Competidor** indirecto con sus chips de IA y su fundición.
! Samsung Electronics | En 2024 tuvo ingresos de unos 300 billones de wones (unos 220.000 millones de dólares). Los dispositivos (DX) dan la mayor parte de los ingresos; la memoria (DS), gran parte de las utilidades en los años buenos. Tuvo dificultades con la HBM3E para NVIDIA y con Samsung Foundry, que en 2025 firmó un gran contrato con Tesla.
@ Los chips GDDR7 de la «RTX Ejemplo» salen de una fábrica de Samsung en Pyeongtaek. Si Samsung no consiguiera fabricarlos con buen rendimiento, NVIDIA dependería más de SK hynix y Micron.
# El contrato Samsung–Tesla | El 28 de julio de 2025, Samsung Electronics informó un contrato de fabricación de chips por unos 22,8 billones de wones (unos 16.500 millones de dólares) con un cliente que Elon Musk confirmó que era Tesla, para fabricar su chip de IA AI6 en la planta de Samsung en Taylor, Texas, hasta 2033. | Aviso regulatorio de Samsung Electronics y publicaciones de Elon Musk (28 de julio de 2025).
% Samsung Electronics en números | 2024 | Samsung Electronics, resultados anuales 2024 (aproximado)
| Indicador | Valor aproximado |
| Ingresos | unos 300 billones de wones (unos 220.000 millones de USD) |
| Utilidad de operación | unos 32,7 billones de wones |
| Áreas | DX (dispositivos), DS (semiconductores), Display, Harman |
~ «Samsung gana sobre todo con celulares.» En los años buenos, la memoria aporta gran parte de las utilidades.
~ «Samsung siempre lidera la memoria.» En HBM se quedó detrás de SK hynix.
~ «Samsung y Apple solo compiten.» Samsung también es proveedor de Apple (pantallas, memoria).
* Convierte los ingresos de Samsung de 300 billones de wones a dólares con un tipo de cambio de 1.365 wones por dólar. ¿Cómo se comparan con los de Apple (391.000 millones en su AF 2024)? | 300.000.000.000.000 ÷ 1.365 ≈ 220.000 millones de dólares. Apple ingresó unos 391.000 millones: alrededor de 1,8 veces más que Samsung Electronics.
N: Convierte 273 billones de wones a miles de millones de dólares con 1.365 wones por dólar. | 200 | 1 | miles de millones de USD | 273 × 10¹² ÷ 1.365 = 200 × 10⁹.
Q: ¿Qué área de Samsung aporta gran parte de las utilidades en los años buenos? | DX (dispositivos) | *DS (semiconductores, sobre todo memoria) | Harman | Seguros | La memoria es muy rentable en los ciclos altos.
VF: Samsung Foundry fabricó las GPU GeForce RTX 30 de NVIDIA. | V | En un proceso de 8 nm.
Q: ¿Qué empresa superó a Samsung como principal proveedor de HBM para NVIDIA? | Micron | *SK hynix | TSMC | Intel | Samsung tuvo problemas de calificación.
Q: ¿Con qué empresa firmó Samsung Foundry un contrato de unos 16.500 millones de dólares en 2025? | Apple | *Tesla | NVIDIA | Google | Para fabricar sus chips de IA en Texas.
= Samsung Electronics tuvo ingresos de unos 300 billones de wones en 2024.
= Los dispositivos dan más ingresos; la memoria, gran parte de las utilidades.
= Samsung se quedó atrás en HBM frente a SK hynix.
= Samsung Display es proveedor clave de pantallas OLED.
= Samsung Foundry tuvo problemas, pero firmó un gran contrato con Tesla en 2025.
& Samsung Electronics, DRAM, NAND, HBM3E, Samsung Foundry, Galaxy, Exynos, OLED
`],
["29.3", "Samsung y NVIDIA: HBM y GDDR", 35, false, `
? ¿Por qué una prueba de calificación de memoria puede mover miles de millones de dólares?
> Explicar el proceso de calificación de un proveedor.
> Describir la relación entre Samsung y NVIDIA en memoria.
> Analizar por qué NVIDIA quiere varios proveedores.
## La calificación
Antes de usar la memoria de un proveedor en sus productos, NVIDIA la somete a una **calificación**: meses de pruebas de rendimiento, consumo, temperatura y confiabilidad en sus GPU reales. La HBM es especialmente difícil: cada pila tiene 8, 12 o 16 dies apilados con miles de conexiones, debe funcionar a gran velocidad junto al chip y no debe calentarse demasiado. Si falla la calificación, el proveedor no vende, aunque su memoria funcione en otros productos.
## La historia reciente
- En **GDDR6** y **GDDR7**, Samsung es un proveedor importante de NVIDIA para tarjetas GeForce y profesionales. Samsung anunció en 2024 y 2025 chips GDDR7 de alta velocidad.
- En **HBM3E**, a lo largo de 2024 se reportaron problemas de **calor y consumo** en los productos de Samsung durante las pruebas con NVIDIA. Mientras tanto, **SK hynix** (y después **Micron**) se llevaron la mayor parte de los pedidos de NVIDIA.
- Samsung vendió HBM a **AMD** y a otros clientes, y en 2025 se informó que avanzaba en la calificación con NVIDIA y en HBM4.
## Por qué NVIDIA quiere varios proveedores
- **Suministro:** la demanda de HBM supera la oferta; un solo proveedor no alcanza.
- **Precio:** con varios proveedores, NVIDIA negocia mejor.
- **Riesgo:** si un proveedor tiene un problema (de calidad, un incendio, una huelga), los otros cubren.
- **Tecnología:** la competencia entre proveedores acelera las mejoras (más capas, más velocidad, menos consumo).
## Lo que estaba en juego para Samsung
La HBM se volvió el producto más rentable de la memoria. Quedarse fuera de los pedidos de NVIDIA significó perder una parte importante del crecimiento del mercado y le costó a Samsung su imagen de líder tecnológico indiscutible. Su presidente, Lee Jae-yong, y sus ejecutivos pidieron disculpas públicamente a inversionistas por los resultados de la división de chips en 2024, algo poco común.
## Una relación de poder
Este caso muestra que, en la cadena de la IA, el **cliente dominante** (NVIDIA) tiene mucho poder sobre sus proveedores: decidir a quién calificar mueve miles de millones. Pero NVIDIA también **necesita** a los tres fabricantes de memoria: sin suficiente HBM, no puede fabricar sus GPU.
! Calificación de proveedores | Proceso de pruebas que un cliente hace antes de usar un componente de un proveedor. Samsung es proveedor importante de GDDR para NVIDIA, pero tuvo dificultades para calificar su HBM3E en 2024–2025, mientras SK hynix y Micron se llevaban los pedidos. NVIDIA quiere varios proveedores por suministro, precio, riesgo y tecnología.
@ En nuestra historia, NVIDIA califica la GDDR7 de Samsung y la de SK hynix para la «RTX Ejemplo». Así, si una fábrica tiene un problema, la otra puede cubrir la producción.
# La disculpa de Samsung | En octubre de 2024, el jefe de la división de semiconductores de Samsung, Jun Young-hyun, publicó una disculpa a inversionistas y empleados por resultados por debajo de lo esperado y reconoció dificultades en la competencia tecnológica, en un contexto en que la empresa no había logrado vender HBM3E en volumen a NVIDIA. | Comunicado de Samsung Electronics (8 de octubre de 2024) y cobertura de prensa económica.
% Proveedores de memoria de NVIDIA (resumen) | 2025 | Comunicados de las empresas y reportes de prensa
| Tipo de memoria | Proveedores principales |
| GDDR6 / GDDR7 (GeForce y profesionales) | Samsung, SK hynix, Micron |
| HBM3 (H100) | SK hynix |
| HBM3E (H200, Blackwell) | SK hynix, Micron; Samsung con calificación posterior |
| HBM4 (Rubin) | SK hynix, Samsung, Micron (en desarrollo y calificación) |
~ «Si una memoria funciona, sirve para cualquier GPU.» Debe pasar la calificación de cada cliente.
~ «NVIDIA puede usar un solo proveedor.» Necesita varios por volumen, precio y riesgo.
~ «Samsung no vende memoria a NVIDIA.» Le vende GDDR y busca recuperar terreno en HBM.
* Escribe la conversación imaginaria (8 líneas) entre un comprador de NVIDIA y un vendedor de Samsung sobre la HBM: qué pide cada uno y qué ofrece. | Ejemplo: NVIDIA pide menos calor y consumo, volumen garantizado y un precio competitivo; Samsung ofrece capacidad de producción, una nueva versión con mejoras y precios atractivos a cambio de un compromiso de compra. NVIDIA acepta seguir con pruebas sin comprometer volumen hasta que pase la calificación.
Q: ¿Qué es la calificación de un proveedor? | Una nota escolar | *Las pruebas que hace un cliente antes de usar sus componentes | Un impuesto | Una garantía | Puede durar meses.
Q: ¿Qué problemas se reportaron en la HBM3E de Samsung durante las pruebas con NVIDIA? | Color | *Calor y consumo | Tamaño de la caja | Precio muy bajo | Durante 2024.
VF: Samsung es un proveedor importante de memoria GDDR para tarjetas de NVIDIA. | V | Incluida GDDR7.
Q: ¿Por qué NVIDIA quiere varios proveedores de HBM? | Por costumbre | *Por suministro, precio, riesgo y competencia tecnológica | Porque lo exige Samsung | Porque es más barato tener uno | Un solo proveedor no alcanza.
Q: ¿Qué muestra el caso Samsung–NVIDIA sobre el poder en la cadena? | Que los proveedores mandan | *Que el cliente dominante tiene mucho poder, aunque también necesita a sus proveedores | Que no hay relación | Que NVIDIA fabrica memoria | Es una relación de dependencia mutua.
= Los proveedores deben pasar la calificación del cliente.
= Samsung vende GDDR a NVIDIA, pero tuvo dificultades con la HBM3E.
= SK hynix y Micron se llevaron la mayor parte de los pedidos de HBM.
= NVIDIA quiere varios proveedores por suministro, precio, riesgo y tecnología.
= El cliente dominante tiene poder, pero depende de sus proveedores.
& calificación, HBM3E, GDDR7, proveedor, Samsung, SK hynix, Micron, poder de negociación
`],
["29.4", "TSMC como negocio: clientes e ingresos por nodo y por plataforma", 45, true, `
? Si TSMC fabrica para Apple, NVIDIA y AMD, ¿quién es su cliente más importante y cuánto gana?
> Interpretar los ingresos de TSMC por nodo, plataforma y región.
> Identificar a sus principales clientes.
> Explicar por qué su rentabilidad es tan alta para una empresa de fabricación.
## Los números (2024)
TSMC informó en 2024 ingresos de unos **2,89 billones de dólares taiwaneses** (alrededor de **90.000 millones de dólares**), un crecimiento de cerca del 34 % en dólares taiwaneses, con un **margen bruto** de alrededor del **56 %** y una utilidad neta de más de 1,1 billones de dólares taiwaneses. En 2025 volvió a crecer con fuerza por la IA (consulta su informe anual de 2025 para las cifras exactas).
## Por nodo
Proporción de los ingresos por obleas en 2024 (lección 12.4):
- **3 nm:** 18 %
- **5 nm:** 34 %
- **7 nm:** 17 %
- **16 nm y mayores:** el resto.
Los nodos avanzados (7 nm o menos) aportaron cerca del **69 %**.
## Por plataforma
- **HPC** (computación de alto rendimiento: CPU, GPU, aceleradores de IA, redes): **51 %**.
- **Smartphones:** **35 %**.
- **IoT** (internet de las cosas): 6 %.
- **Automotriz:** 5 %.
- Electrónica de consumo y otros: el resto.
Que **HPC supere a los celulares** fue un cambio histórico, impulsado por la IA.
## Por región
La mayor parte de sus ingresos viene de clientes con sede en **Norteamérica** (alrededor del 70 % en 2024), porque allí están Apple, NVIDIA, AMD, Qualcomm, Broadcom y otros. China representó alrededor del 11 %.
## Los clientes
TSMC no publica los nombres de sus clientes con sus porcentajes exactos, pero informa que su mayor cliente es una gran proporción de sus ingresos. Por estimaciones de analistas:
- **Apple** fue durante años su mayor cliente, con alrededor de una cuarta parte de los ingresos.
- **NVIDIA** creció hasta convertirse en uno de sus dos mayores clientes, y varios analistas estimaron que en 2025 podría superar a Apple.
- Otros grandes clientes: AMD, Qualcomm, Broadcom, MediaTek, Intel (para algunas piezas), Marvell, Sony.
## Por qué gana tanto
- **Liderazgo tecnológico:** en los nodos más avanzados casi no tiene competencia efectiva (lección 12.7).
- **Escala:** reparte enormes inversiones entre muchos clientes.
- **Precios:** sube los precios de las obleas avanzadas y del empaquetado CoWoS cuando la demanda lo permite.
- **Utilización alta** de sus fábricas (lección 12.3).
Su principal costo es la **depreciación** de las máquinas: invierte decenas de miles de millones al año para mantenerse adelante.
! TSMC como negocio | En 2024 TSMC tuvo ingresos de unos 90.000 millones de dólares con un margen bruto de alrededor del 56 %. La plataforma HPC (con la IA) aportó el 51 % y los smartphones el 35 %; los nodos de 7 nm o menos, cerca del 69 %. Sus mayores clientes son Apple y NVIDIA, y la mayoría de sus ingresos viene de clientes de Norteamérica.
@ Cada chip EX104 de la «RTX Ejemplo» suma a la plataforma HPC de TSMC… aunque en realidad las tarjetas para juegos se cuentan dentro de los ingresos de NVIDIA, que es el cliente de TSMC.
# Resultados de TSMC en 2024 | TSMC informó para 2024 ingresos netos de 2.894.310 millones de dólares taiwaneses, un aumento del 33,9 % frente a 2023, un margen bruto del 56,1 % y una utilidad neta de 1.173.270 millones de dólares taiwaneses. La plataforma HPC representó el 51 % de sus ingresos netos. | TSMC, resultados del cuarto trimestre y del año 2024 (16 de enero de 2025).
% Ingresos de TSMC por plataforma | 2024 | TSMC, resultados anuales 2024
| Plataforma | Participación |
| HPC | 51 % |
| Smartphones | 35 % |
| IoT | 6 % |
| Automotriz | 5 % |
| Electrónica de consumo y otros | 3 % |
~ «A TSMC le va bien solo por los celulares.» Desde 2024, HPC (con la IA) aporta más que los celulares.
~ «Una fábrica no puede tener márgenes altos.» TSMC tiene un margen bruto de alrededor del 56 % por su liderazgo.
~ «TSMC publica cuánto le compra cada cliente.» Los porcentajes por cliente son estimaciones.
* Con ingresos de unos 90.000 millones de dólares, calcula cuánto aportaron HPC (51 %) y smartphones (35 %). Si NVIDIA aportara el 15 % de los ingresos, ¿cuánto sería? | HPC: 90.000 × 0,51 = 45.900 millones. Smartphones: 31.500 millones. NVIDIA con 15 %: 13.500 millones de dólares.
N: Si TSMC ingresa 90.000 millones y HPC aporta el 51 %, ¿cuántos millones aporta HPC? | 45900 | 0 | millones | 90.000 × 0,51 = 45.900.
Q: ¿Qué plataforma aportó más ingresos a TSMC en 2024? | Smartphones | *HPC | Automotriz | IoT | 51 % del total.
VF: La mayoría de los ingresos de TSMC viene de clientes con sede en Norteamérica. | V | Alrededor del 70 % en 2024.
Q: ¿Cuál fue aproximadamente el margen bruto de TSMC en 2024? | 20 % | *56 % | 90 % | 10 % | Muy alto para una empresa de fabricación.
Q: ¿Cuál ha sido durante años el mayor cliente de TSMC? | Intel | *Apple | Sony | Tesla | NVIDIA podría superarlo.
= TSMC ingresó unos 90.000 millones de dólares en 2024, con margen bruto de 56 %.
= HPC (51 %) superó a los smartphones (35 %).
= Los nodos de 7 nm o menos aportaron cerca del 69 %.
= Sus mayores clientes son Apple y NVIDIA; la mayoría están en Norteamérica.
= Su liderazgo y escala explican su rentabilidad.
& TSMC, ingresos por nodo, HPC, margen bruto, cliente, depreciación, CoWoS
`],
["29.5", "TSMC: organización y la regla de no competir con sus clientes", 35, false, `
? ¿Por qué Apple y NVIDIA confían sus diseños más secretos a la misma empresa?
> Explicar la regla de neutralidad de TSMC.
> Describir cómo se organiza y gobierna TSMC.
> Analizar su cultura y sus retos.
## «Socio de confianza»
TSMC se presenta como el **«socio de confianza»** de sus clientes. Su regla más importante es **no diseñar ni vender chips propios que compitan con ellos**: es una fundición **pura** (lección 12.2). Gracias a eso, empresas rivales (Apple y Qualcomm, NVIDIA y AMD) pueden fabricar en el mismo lugar sin temor a que la fábrica se convierta en su competidora. Para proteger los diseños, TSMC usa estrictas medidas de **confidencialidad**: equipos separados por cliente, controles de acceso y sistemas de seguridad de la información.
## La diferencia con Samsung e Intel
**Samsung** e **Intel** también fabrican para otros, pero **además diseñan chips propios** que compiten con sus clientes (procesadores Exynos, CPU Core). Esto es una desventaja para ganar la confianza de empresas como Apple o NVIDIA, y una de las razones por las que Intel separó a Intel Foundry como subsidiaria (lección 28.5).
## Organización
- **Sede:** Hsinchu, Taiwán. Fábricas en Taiwán (Hsinchu, Taichung, Tainan, Kaohsiung), China (Nankín, Shanghái), EE. UU. (Arizona), Japón (Kumamoto) y Alemania (Dresde, en construcción).
- **Liderazgo:** C. C. Wei es presidente del consejo y director general desde 2024.
- **Gobierno:** consejo con mayoría de consejeros independientes; el gobierno de Taiwán, a través de su Fondo Nacional de Desarrollo, conserva una participación (alrededor del 6 %); la mayoría de las acciones las tienen inversionistas de todo el mundo. Cotiza en Taiwán y, mediante certificados (ADR), en la Bolsa de Nueva York.
- **Áreas:** investigación y desarrollo de procesos, operaciones de fábricas, empaquetado avanzado (3DFabric), soporte de diseño a clientes (con su ecosistema de socios OIP), ventas y finanzas.
## Cultura
TSMC es conocida por su **disciplina**, la ejecución precisa y la dedicación intensa de su personal: se dice que sus ingenieros responden de inmediato a cualquier problema de una fábrica, a cualquier hora. Esta cultura es una ventaja, pero también genera tensiones al trasladarla a otros países (lección 14.4).
## Retos
- Mantener la **neutralidad** cuando unos pocos clientes (Apple, NVIDIA) concentran gran parte de sus ingresos y piden prioridad.
- **Geopolítica:** Taiwán, China y EE. UU. (lección 14.1); en 2025 enfrentó presiones arancelarias y de inversión en EE. UU.
- **Energía y agua** en Taiwán.
- **Talento:** atraer y formar ingenieros en un mercado competitivo.
! Neutralidad de TSMC | TSMC no diseña ni vende chips que compitan con sus clientes y protege sus diseños con estricta confidencialidad: por eso rivales como Apple y Qualcomm o NVIDIA y AMD fabrican en ella. Tiene sede en Hsinchu, un consejo mayoritariamente independiente, una participación menor del gobierno de Taiwán y una cultura de disciplina y ejecución.
@ En nuestra historia, el diseño del EX104 de la «RTX Ejemplo» entra a TSMC con un acuerdo de confidencialidad estricto: los ingenieros que fabrican chips de AMD en la planta vecina no pueden verlo.
# Ningún producto propio | TSMC describe en su informe anual su modelo de negocio de «fundición dedicada», según el cual no diseña, fabrica ni comercializa productos de semiconductores con su propia marca, para evitar competir con sus clientes. | TSMC, informe anual 2024.
% Fundiciones y conflicto con sus clientes | 2025 | Informes anuales de las empresas
| Fundición | ¿Diseña chips propios que compiten con clientes? |
| TSMC | No |
| GlobalFoundries | No |
| Samsung Foundry | Sí (Exynos, memoria) |
| Intel Foundry | Sí (CPU de Intel) |
~ «TSMC hace sus propios procesadores.» No diseña ni vende chips con su marca.
~ «TSMC es una empresa del gobierno de Taiwán.» El gobierno tiene una participación menor; la mayoría es de inversionistas de todo el mundo.
~ «La confidencialidad no importa en una fábrica.» Es clave para que rivales fabriquen en el mismo lugar.
* Explica por qué a NVIDIA le preocuparía más fabricar en Samsung Foundry o Intel Foundry que en TSMC, aunque los precios fueran similares. | Samsung e Intel diseñan chips propios que pueden competir con NVIDIA (Samsung con aceleradores y memoria, Intel con GPU y aceleradores de IA). NVIDIA temería por la confidencialidad de sus diseños y por recibir menos prioridad en la capacidad. TSMC, al no tener productos propios, no tiene ese conflicto de intereses.
Q: ¿Cuál es la regla más importante del modelo de TSMC? | Fabricar solo memorias | *No diseñar ni vender chips que compitan con sus clientes | Vender celulares | Tener una sola fábrica | Es una fundición pura.
Q: ¿Dónde tiene su sede TSMC? | Taipéi | *Hsinchu | Seúl | Tokio | En el Parque Científico de Hsinchu.
VF: Samsung Foundry e Intel Foundry también diseñan chips propios que pueden competir con sus clientes. | V | Es una desventaja frente a TSMC.
Q: ¿Quién es presidente del consejo y director general de TSMC desde 2024? | Morris Chang | Mark Liu | *C. C. Wei | Lisa Su | Asumió ambos cargos en 2024.
Q: ¿Cuál es un reto de TSMC? | No tener clientes | *Mantener la neutralidad cuando pocos clientes concentran gran parte de sus ingresos | No tener tecnología | Falta de demanda | También la geopolítica.
= TSMC no compite con sus clientes y protege sus diseños.
= Por eso rivales fabrican en la misma empresa.
= Samsung e Intel tienen ese conflicto de intereses.
= TSMC tiene sede en Hsinchu, consejo independiente y una cultura de disciplina.
= Sus retos: neutralidad, geopolítica, energía y talento.
& TSMC, neutralidad, fundición pura, confidencialidad, C. C. Wei, gobierno corporativo, Hsinchu
`],
["29.6", "SK hynix, Micron y ASML", 40, false, `
? ¿Qué tres empresas, casi desconocidas para el público, son indispensables para cada GPU de IA?
> Describir el negocio y la posición de SK hynix, Micron y ASML.
> Relacionar a cada una con NVIDIA y la cadena de la IA.
> Analizar sus riesgos y oportunidades.
## SK hynix
- **Origen:** nació como Hyundai Electronics (1983); se fusionó con LG Semicon en 1999 como **Hynix**, pasó años difíciles y en **2012** la compró el grupo **SK** (otro chaebol coreano).
- **Negocio:** memoria **DRAM** y **NAND**. Desarrolló la primera HBM con AMD (2013) y se volvió el **principal proveedor de HBM** de NVIDIA (HBM3 para la H100, HBM3E para la H200 y Blackwell).
- **Resultados:** en 2024 tuvo ingresos récord de unos **66 billones de wones** y una utilidad de operación de unos **23,5 billones**, gracias a la HBM, y en 2025 siguió creciendo.
- **Riesgos:** ciclos de la memoria y competencia de Samsung y Micron en HBM4.
## Micron
- **Origen:** fundada en **1978** en **Boise, Idaho**, es la única gran fabricante estadounidense de DRAM.
- **Negocio:** DRAM, NAND, **GDDR6X** (desarrollada con NVIDIA), GDDR7 y **HBM3E** (entró como proveedor de NVIDIA para la H200 y Blackwell). Fábricas en EE. UU., Taiwán, Japón y Singapur; construye nuevas fábricas en Idaho y Nueva York con apoyo de la ley CHIPS.
- **Resultados:** en su año fiscal 2025 (terminado en agosto de 2025) informó ingresos de unos **37.400 millones de dólares**, con fuerte crecimiento de la HBM.
- **Riesgos:** ciclos de precios y la necesidad de inversiones enormes.
## ASML
- **Origen:** fundada en **1984** en Veldhoven, Países Bajos (lección 11.4).
- **Negocio:** máquinas de litografía **DUV** y **EUV** (única fabricante de EUV), metrología y servicios. Clientes: TSMC, Samsung, Intel, SK hynix, Micron y fabricantes chinos (solo DUV).
- **Resultados:** en 2024 tuvo ventas de unos **28.300 millones de euros**, con un margen bruto de alrededor del 51 %.
- **Riesgos:** controles de exportación hacia China (que fue un mercado muy grande en 2023–2024), ciclos de inversión de las fábricas y la complejidad de su cadena de proveedores.
## Por qué son «socios silenciosos»
Ninguna de estas empresas vende al consumidor final ni aparece en la caja de una tarjeta, pero:
- sin **ASML**, TSMC no podría fabricar los chips de NVIDIA;
- sin **SK hynix** y **Micron**, no habría HBM para las GPU de IA ni GDDR para muchas tarjetas.
El auge de la IA hizo que sus acciones y ganancias subieran junto con las de NVIDIA: son parte del mismo ecosistema.
## Qualcomm, un caso aparte
Aunque no es un socio de NVIDIA, **Qualcomm** (EE. UU.) es otra pieza clave del ecosistema: diseña los chips **Snapdragon** de muchos celulares Android, módems 5G (fue proveedora de módems del iPhone) y cobra **licencias** por sus patentes de telecomunicaciones. Es cliente de TSMC y Samsung Foundry y compite con NVIDIA en chips para PC con Arm y para autos (lección 33.1).
! Socios silenciosos | SK hynix (Corea del Sur, líder en HBM, ingresos récord en 2024), Micron (EE. UU., DRAM, GDDR6X/GDDR7 y HBM3E) y ASML (Países Bajos, única fabricante de máquinas EUV) no aparecen en la caja, pero sin ellos no existirían las GPU de IA de NVIDIA. Sus resultados suben y bajan con la industria.
@ La «RTX Ejemplo» no existiría sin ASML (sus máquinas imprimieron el chip), ni sin SK hynix y Samsung (su memoria GDDR7). Ninguna de las tres aparece en la caja de la tarjeta.
# Récord de SK hynix | SK hynix informó para 2024 ingresos de 66,19 billones de wones y una utilidad de operación de 23,47 billones de wones, ambos récords, impulsados por la HBM y la memoria para servidores de IA. | SK hynix, resultados anuales 2024 (enero de 2025).
% Los socios silenciosos en números | 2024–2025 | Informes anuales de cada empresa (aproximado)
| Empresa | País | Negocio | Resultado reciente |
| SK hynix | Corea del Sur | DRAM, NAND, HBM | Ingresos de 66,2 billones de wones (2024) |
| Micron | EE. UU. | DRAM, NAND, GDDR, HBM | Ingresos de unos 37.400 millones de USD (AF 2025) |
| ASML | Países Bajos | Máquinas de litografía | Ventas de 28.300 millones de euros (2024) |
~ «Estas empresas solo trabajan para NVIDIA.» Venden a muchos clientes de la industria.
~ «Micron es una empresa asiática.» Es estadounidense, con sede en Boise.
~ «Si no aparecen en la caja, no importan.» Sin ellas no existirían las GPU.
* Elige una de las tres empresas y explica qué le pasaría a NVIDIA si esa empresa dejara de producir durante seis meses. | ASML: TSMC no podría instalar nuevas máquinas EUV ni recibir mantenimiento, lo que con el tiempo frenaría la producción avanzada y los nuevos nodos. SK hynix: NVIDIA perdería a su principal proveedor de HBM; tendría que depender de Micron y Samsung, sin suficiente volumen, y produciría muchas menos GPU de IA. Micron: perdería un proveedor de HBM y GDDR; la escasez subiría los precios.
Q: ¿Qué grupo coreano compró Hynix en 2012? | Samsung | Hyundai | *SK | LG | Hoy se llama SK hynix.
Q: ¿Dónde tiene su sede Micron? | Seúl | *Boise, Idaho (EE. UU.) | Veldhoven | Hsinchu | Es la única gran fabricante estadounidense de DRAM.
VF: ASML es la única empresa que fabrica máquinas de litografía EUV. | V | Tiene su sede en los Países Bajos.
Q: ¿Qué memoria desarrolló Micron junto con NVIDIA? | HBM | *GDDR6X | DDR5 | NAND | La usaron las RTX 30 y 40 de gama alta.
Q: ¿Por qué se les llama «socios silenciosos»? | Porque no hablan | *Porque no venden al consumidor ni aparecen en la caja, pero son indispensables | Porque son pequeños | Porque no tienen clientes | Sin ellos no hay GPU.
= SK hynix es líder en HBM y tuvo ingresos récord en 2024.
= Micron es la gran fabricante estadounidense de DRAM, GDDR y HBM.
= ASML es la única fabricante de máquinas EUV.
= No aparecen en la caja, pero son indispensables.
= Qualcomm es otra pieza clave en celulares, módems y licencias.
& SK hynix, Micron, ASML, HBM, GDDR6X, EUV, Qualcomm, socio silencioso
`]
  ],
  extra: ``
});
