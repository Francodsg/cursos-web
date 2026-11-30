# Plan 8: curso web «Cómo funciona todo el ecosistema de la tecnología para hacer las tarjetas gráficas de NVIDIA»
*(y cómo funcionan otras compañías relacionadas con la tecnología)*

> Documento de planificación. No incluye código. **Solo en español.**
> Estado: **aprobado** (sin cambios) el 28 de noviembre de 2026. El sitio se construye en `sitios/ecosistema-tecnologia/`.
> Respuestas a las preguntas de revisión: el tamaño se mantiene (199 lecciones, 187 h 35 min); los precios de compra van en pesos mexicanos y euros; no se agregan módulos de empresas (ASML, SK hynix, Micron y Qualcomm se tratan dentro de M29 y M33).

---

## 0. Contexto y decisiones

| Tema | Decisión |
|---|---|
| Público | Hispanohablantes desde 14–15 años, sin conocimientos previos: gamers, estudiantes, curiosos de la IA, futuros ingenieros o inversionistas. |
| Idioma | **Solo español.** Los nombres comerciales en inglés (GeForce, Tensor Cores, Data Center) se dejan como nombres propios y se explican en español la primera vez que aparecen. Prueba automática de idioma. |
| Matemáticas | Solo aritmética, porcentajes y reglas de tres (ancho de banda, costo por chip), paso a paso. |
| Formato numérico | Coma decimal (13,5 nm), unidades SI. Dinero en **dólares estadounidenses (USD)**, porque así reportan las empresas; ejemplos de compra también en **pesos mexicanos y euros**. |
| Cifras financieras | Cada cifra lleva **fecha y fuente** («año fiscal 2025 de NVIDIA, informe 10-K»). Las volátiles (acciones, precios de tarjetas) se marcan como «aproximadas a nov. 2026». |
| Hechos y opiniones | Hechos públicos con fuente; pronósticos y opiniones en un recuadro **«Debate»** con varias posturas. |
| Ética | Contenido educativo; **no es asesoría de inversión ni de compra**; sin publicidad de marcas. |
| Texto de lecciones | **Texto completo en cada lección**, construido a mano. |
| Hilo conductor | **«El viaje de una GPU»**: una tarjeta ficticia, la «RTX Ejemplo» (marcada siempre como ficticia), que seguimos desde la arena hasta la PC del usuario y el centro de datos. |

---

## 1. Estructura general

### 1.1 Niveles y módulos

| Nivel | Nombre | Módulos | Lecciones | Duración |
|---|---|---|---|---|
| 1 | Fundamentos: qué es una tarjeta gráfica e historia | M1–M4 (4) | 28 | 24 h 15 min |
| 2 | Cómo se diseña un chip GPU | M5–M9 (5) | 32 | 29 h 00 min |
| 3 | Cómo se fabrica | M10–M14 (5) | 30 | 27 h 30 min |
| 4 | Ensamblaje y mercado | M15–M18 (4) | 24 | 21 h 25 min |
| 5 | Software y controladores | M19–M22 (4) | 23 | 21 h 30 min |
| 6 | Cómo NVIDIA gana dinero y se organiza | M23–M26 (4) | 22 | 20 h 50 min |
| 7 | Otras compañías de tecnología | M27–M33 (7) | 40 | 35 h 35 min |
| — | Evaluación final (proyecto y examen) | — | — | 7 h 30 min |
| **Total** | | **33 módulos** | **199 lecciones** | **187 h 35 min** |

Duración = minutos de lecciones + actividad práctica del módulo + quiz del módulo; cada nivel suma 45 min de examen de nivel.

### 1.2 Plantilla fija de cada lección

1. **Pregunta inicial**.
2. **Objetivos** (2–3, medibles).
3. **Explicación** (800–1 500 palabras) con subtítulos, diagramas SVG y analogías.
4. **Concepto clave** en recuadro.
5. **El viaje de una GPU**.
6. **Ejemplo resuelto o caso real** con fuente.
7. **Datos en contexto**: tabla o gráfico pequeño con fecha.
8. **Mitos y errores frecuentes** (3–5).
9. **Actividad práctica** con solución desplegable.
10. **Mini-quiz** de 5 preguntas con explicación.
11. **Resumen** en 5 puntos, términos del glosario y enlace a la siguiente lección.

### 1.3 Rutas y dependencias

- **Ruta completa:** los 33 módulos en orden.
- **Rutas temáticas:** Gamer y comprador (M1, M2, M6, M7, M15–M20, M22) · Ingeniería del chip (M5–M14) · Negocios e inversión (M4, M12, M13, M14, M23–M33).
- **Ruta exprés (★):** unas 70 lecciones esenciales (~55 h).
- **Dependencias recomendadas:** M5 antes del resto del Nivel 2; M10–M11 antes de M12; M23 antes de M24–M26; M27 antes de M28–M33.
- **Modo libre:** nada se bloquea; solo el certificado exige aprobar.

---

## 2. Contenido por nivel y módulo

### NIVEL 1 · Fundamentos — 24 h 15 min
Objetivos: explicar qué es una GPU y en qué se diferencia de una tarjeta gráfica y de una CPU; identificar las partes físicas; describir 6 usos reales; narrar la historia de las GPU y de NVIDIA.

#### M1. Qué es una tarjeta gráfica — 5 h 50 min
| # | Lección | Min |
|---|---|---|
| 1.1 ★ | Bienvenida y mapa del ecosistema: de la arena a tu pantalla | 30 |
| 1.2 ★ | La computadora por dentro: CPU, RAM, almacenamiento, placa base | 40 |
| 1.3 ★ | GPU frente a tarjeta gráfica: no son lo mismo | 40 |
| 1.4 ★ | CPU frente a GPU: pocos núcleos listos contra miles de núcleos simples | 45 |
| 1.5 | Cómo se forma una imagen: píxeles, resolución, fotogramas y FPS | 45 |
| 1.6 ★ | Partes de una tarjeta: PCB, chip, VRAM, VRM, disipador, salidas de video | 45 |
| 1.7 | GPU integrada y dedicada; en portátiles, consolas y celulares | 35 |

Actividad (45 min): diagrama interactivo «Desarma una tarjeta». Quiz (25 min).

#### M2. Para qué sirve una GPU — 6 h 10 min
| # | Lección | Min |
|---|---|---|
| 2.1 ★ | Videojuegos: del 2D al 3D en tiempo real | 45 |
| 2.2 ★ | Inteligencia artificial: entrenar e inferir | 50 |
| 2.3 | Diseño gráfico, 3D y animación (render, Blender) | 40 |
| 2.4 | Edición y codificación de video, *streaming* (NVENC) | 40 |
| 2.5 | Minería de criptomonedas: el auge, el paso de Ethereum a prueba de participación (2022) y sus efectos | 45 |
| 2.6 ★ | Computación científica: clima, medicina, física, supercomputadoras | 45 |
| 2.7 | Otros usos: autos, robots, realidad virtual, nube | 35 |

Actividad (45 min): 8 casos «¿qué GPU necesita?». Quiz (25 min).

#### M3. Historia de las GPU — 4 h 55 min
| # | Lección | Min |
|---|---|---|
| 3.1 | Antes de la GPU: arcades y tarjetas MDA, CGA, EGA y VGA | 40 |
| 3.2 | Los aceleradores 3D de los 90: 3dfx Voodoo, ATI, S3, Matrox | 40 |
| 3.3 ★ | 1999: GeForce 256 y el nacimiento del término «GPU» | 35 |
| 3.4 | Shaders programables y la rivalidad NVIDIA–ATI (2001–2006) | 40 |
| 3.5 | AMD compra ATI (2006) y nace el cómputo general en GPU (GPGPU) | 35 |
| 3.6 ★ | De 2010 a hoy: móviles, consolas, nube e IA | 40 |

Actividad (40 min): línea de tiempo interactiva con 20 hitos. Quiz (25 min).

#### M4. Historia de NVIDIA — 6 h 35 min
| # | Lección | Min |
|---|---|---|
| 4.1 ★ | 1993: Jensen Huang, Chris Malachowsky y Curtis Priem fundan NVIDIA | 35 |
| 4.2 | NV1, el casi fracaso, y RIVA 128, la salvación | 40 |
| 4.3 | Salida a bolsa (1999), Xbox original y GeForce | 40 |
| 4.4 ★ | 2006: CUDA, la apuesta que nadie entendía | 45 |
| 4.5 ★ | 2012: AlexNet y el despertar del aprendizaje profundo | 40 |
| 4.6 ★ | Las arquitecturas: de Tesla y Fermi a Hopper, Blackwell y Rubin | 50 |
| 4.7 | Tropiezos: Tegra en celulares, el intento de comprar Arm (2020–2022) | 35 |
| 4.8 ★ | De empresa de videojuegos a gigante de la IA (2023–2026) | 40 |

Actividad (45 min): ficha técnica de 3 arquitecturas. Quiz (25 min). **Examen del Nivel 1 (45 min).**

### NIVEL 2 · Cómo se diseña un chip GPU — 29 h 00 min
Objetivos: explicar transistores, nodos y Ley de Moore; describir la arquitectura interna (SM, núcleos CUDA, cachés); calcular el ancho de banda; diferenciar rasterización, ray tracing y Tensor Cores; estimar consumo y refrigeración.

#### M5. Electrónica mínima para entender un chip — 5 h 10 min
| # | Lección | Min |
|---|---|---|
| 5.1 | Voltaje, corriente y potencia en 35 minutos | 35 |
| 5.2 ★ | El transistor: un interruptor diminuto | 40 |
| 5.3 | De transistores a puertas lógicas y al sistema binario | 45 |
| 5.4 | Circuito integrado, *die* y encapsulado | 40 |
| 5.5 ★ | Nanómetros y «nodos»: qué significa (y qué no) un chip de 3 nm | 45 |
| 5.6 | Leyes de Moore y de Dennard: por qué cada avance cuesta más | 40 |

Actividad (40 min): densidad de transistores de 4 chips reales. Quiz (25 min).

#### M6. Arquitectura de una GPU — 7 h 10 min
| # | Lección | Min |
|---|---|---|
| 6.1 ★ | El *pipeline* gráfico: vértices, rasterización, píxeles | 50 |
| 6.2 ★ | Paralelismo: hilos, *warps* y el modelo SIMT | 45 |
| 6.3 ★ | Streaming Multiprocessors (SM) y GPC | 45 |
| 6.4 ★ | Núcleos CUDA: qué son y por qué su número engaña | 40 |
| 6.5 | Registros, caché L1/L2 y jerarquía de memoria | 40 |
| 6.6 | Unidades fijas: texturas (TMU), ROP, codificadores de video | 35 |
| 6.7 | Leer un diagrama de bloques real (AD102 y GB202) | 45 |
| 6.8 ★ | Cómo se diseña un chip: equipos, herramientas EDA (Synopsys, Cadence), verificación y *tape-out* | 50 |

Actividad (50 min): simulador «CPU contra GPU pintando una imagen». Quiz (30 min).

#### M7. Memoria VRAM y ancho de banda — 5 h 05 min
| # | Lección | Min |
|---|---|---|
| 7.1 ★ | Qué es la VRAM y por qué la GPU necesita la suya | 35 |
| 7.2 | GDDR6, GDDR6X y GDDR7 | 40 |
| 7.3 ★ | HBM: memoria apilada para IA (HBM3, HBM3E, HBM4) | 45 |
| 7.4 ★ | Ancho de banda: bus × velocidad ÷ 8 | 45 |
| 7.5 | ¿Cuánta VRAM necesitas? Juegos, IA y video | 40 |
| 7.6 | Quién fabrica la memoria: Samsung, SK hynix, Micron | 35 |

Actividad (40 min): calculadora de ancho de banda con 6 tarjetas. Quiz (25 min).

#### M8. Ray tracing, Tensor Cores y cómputo especializado — 5 h 35 min
| # | Lección | Min |
|---|---|---|
| 8.1 ★ | Rasterización contra trazado de rayos | 45 |
| 8.2 | RT Cores: estructuras BVH e intersecciones | 45 |
| 8.3 ★ | Tensor Cores: máquinas de multiplicar matrices | 45 |
| 8.4 | Formatos numéricos: FP32, FP16, BF16, FP8, FP4, INT8 | 45 |
| 8.5 | TFLOPS y TOPS: cómo leer (y desconfiar de) las cifras | 40 |
| 8.6 | Del chip al sistema: NVLink, varias GPU y superchips Grace | 45 |

Actividad (45 min): simulador de rayos de luz en 2D. Quiz (25 min).

#### M9. Consumo, energía y refrigeración — 5 h 15 min
| # | Lección | Min |
|---|---|---|
| 9.1 ★ | TDP/TGP: de dónde sale el calor | 40 |
| 9.2 | Etapas de energía (VRM) en la tarjeta | 40 |
| 9.3 ★ | Fuentes de poder y conectores (8 pines, 12V-2x6) | 40 |
| 9.4 | Disipadores, *heatpipes*, cámara de vapor y ventiladores | 40 |
| 9.5 | Refrigeración líquida y en centros de datos | 40 |
| 9.6 | Rendimiento por watt, *undervolting* y *overclocking* | 45 |

Actividad (45 min): calculadora de fuente de poder y costo eléctrico. Quiz (25 min). **Examen del Nivel 2 (45 min).**

### NIVEL 3 · Cómo se fabrica — 27 h 30 min
Objetivos: describir el proceso de la arena al chip encapsulado; explicar la fotolitografía y la EUV; distinguir *fabless*, *foundry* e IDM; trazar la cadena de suministro; analizar escasez, geopolítica y costos.

#### M10. De la arena a la oblea — 4 h 30 min
| # | Lección | Min |
|---|---|---|
| 10.1 ★ | Silicio: de la arena al lingote (método Czochralski) | 40 |
| 10.2 | Obleas de 300 mm: corte, pulido y pureza | 35 |
| 10.3 | Salas limpias: por qué una mota destruye un chip | 35 |
| 10.4 ★ | Etapas de fabricación: depósito, grabado, dopaje y pulido (CMP) | 50 |
| 10.5 ★ | Rendimiento (*yield*), defectos y clasificación (*binning*) | 45 |

Actividad (40 min): calculadora de chips por oblea y rendimiento. Quiz (25 min).

#### M11. Litografía — 5 h 20 min
| # | Lección | Min |
|---|---|---|
| 11.1 ★ | Fotolitografía: luz, máscara y fotorresina | 45 |
| 11.2 | Litografía DUV y multipatrón | 40 |
| 11.3 ★ | EUV: luz de 13,5 nm obtenida de gotas de estaño | 50 |
| 11.4 ★ | ASML, la única que fabrica máquinas EUV; Zeiss y sus proveedores | 40 |
| 11.5 | EUV High-NA y lo que viene | 35 |
| 11.6 | Transistores FinFET, GAA (nanohojas) y alimentación trasera | 45 |

Actividad (40 min): animación paso a paso de una exposición. Quiz (25 min).

#### M12. TSMC y las fábricas de semiconductores — 6 h 05 min
| # | Lección | Min |
|---|---|---|
| 12.1 ★ | *Fabless*, *foundry* e IDM: tres maneras de hacer chips | 45 |
| 12.2 ★ | Historia de TSMC: Morris Chang (1987) | 40 |
| 12.3 | Dentro de una gigafab: costos, tiempos y personal | 45 |
| 12.4 | Nodos de TSMC: N5, N4, N3, N2 y sus clientes | 40 |
| 12.5 ★ | Empaquetado avanzado: CoWoS, *chiplets* e interposers | 45 |
| 12.6 | Prueba, corte y encapsulado (empresas OSAT: ASE, Amkor) | 40 |
| 12.7 | Competidores: Samsung Foundry, Intel Foundry, SMIC, GlobalFoundries, Rapidus | 40 |

Actividad (45 min): juego «Dirige una fab». Quiz (25 min).

#### M13. Cadena de suministro global — 5 h 25 min
| # | Lección | Min |
|---|---|---|
| 13.1 ★ | El mapa mundial: quién hace qué y en qué país | 50 |
| 13.2 | Materias primas: gases, galio, germanio y químicos | 40 |
| 13.3 | De la oblea a la tienda: cuántos meses tarda | 40 |
| 13.4 ★ | La escasez de chips de 2020–2023: pandemia, cripto y autos | 45 |
| 13.5 | La escasez de la IA: CoWoS y HBM como cuellos de botella | 40 |
| 13.6 | Inventarios y ciclos de la industria | 40 |

Actividad (45 min): mapa «Sigue el viaje de la RTX Ejemplo». Quiz (25 min).

#### M14. Geopolítica y costos — 5 h 25 min
| # | Lección | Min |
|---|---|---|
| 14.1 ★ | Taiwán, China y el «escudo de silicio» | 45 |
| 14.2 ★ | Controles de exportación de EE. UU. y los chips para China | 45 |
| 14.3 | Políticas industriales: CHIPS Act, UE, Japón, Corea, India | 40 |
| 14.4 | Nuevas fábricas: Arizona, Kumamoto, Dresde | 35 |
| 14.5 ★ | Cuánto cuesta una oblea, un chip y una tarjeta: desglose | 50 |
| 14.6 | Riesgos: sismos, agua, energía y conflictos | 35 |

Actividad (50 min): desglose del costo de la RTX Ejemplo. Quiz (25 min). **Examen del Nivel 3 (45 min).**

### NIVEL 4 · Ensamblaje y mercado — 21 h 25 min
Objetivos: explicar cómo un chip se convierte en tarjeta y qué hace cada marca socia; leer nombres y gamas; entender precios y canales; elegir e instalar una tarjeta.

#### M15. Del chip a la tarjeta: las marcas socias — 5 h 10 min
| # | Lección | Min |
|---|---|---|
| 15.1 ★ | Diseño de referencia, Founders Edition y modelos personalizados | 40 |
| 15.2 ★ | Las marcas socias (AIC): ASUS (ROG, TUF), MSI, Gigabyte (AORUS), Zotac, PNY, Palit, Inno3D, Gainward, Galax, Colorful | 50 |
| 15.3 | El caso EVGA: por qué dejó las tarjetas gráficas en 2022 | 40 |
| 15.4 | Cómo se ensambla: PCB, montaje SMT, pruebas y empaque | 45 |
| 15.5 ★ | Márgenes: quién gana cuánto en una tarjeta | 40 |
| 15.6 | Socios de AMD e Intel: Sapphire, PowerColor, XFX, ASRock y otros | 30 |

Actividad (40 min): comparar 3 versiones de un mismo chip. Quiz (25 min).

#### M16. Familias y gamas de producto — 5 h 40 min
| # | Lección | Min |
|---|---|---|
| 16.1 ★ | Cómo leer un nombre: RTX 5070 Ti, sufijos y generaciones | 40 |
| 16.2 ★ | GeForce: gama de entrada, media, alta y entusiasta | 40 |
| 16.3 | GPU para portátiles y el límite de potencia (TGP) | 35 |
| 16.4 | Profesionales: de Quadro a RTX PRO | 40 |
| 16.5 ★ | Centros de datos: A100, H100, H200, B200, GB200 NVL72 y Rubin | 50 |
| 16.6 | Sistemas embebidos y de escritorio para IA: Jetson, DRIVE, DGX Spark | 35 |
| 16.7 | Consolas: Nintendo Switch y Switch 2 | 30 |

Actividad (45 min): «decodificador» de nombres. Quiz (25 min).

#### M17. Mercado, precios y canales — 4 h 20 min
| # | Lección | Min |
|---|---|---|
| 17.1 | Cómo se lanza una GPU: anuncio, embargo de reseñas, existencias | 40 |
| 17.2 ★ | Precio de lista (MSRP) frente a precio real; revendedores | 40 |
| 17.3 | Segunda mano y tarjetas que se usaron para minar | 40 |
| 17.4 | Cuotas de mercado: NVIDIA, AMD e Intel | 35 |
| 17.5 | Comprar en Latinoamérica y España: importación, impuestos y garantía | 40 |

Actividad (40 min): lista de revisión para comprar usado. Quiz (25 min).

#### M18. Cómo elegir una tarjeta gráfica — 5 h 30 min
| # | Lección | Min |
|---|---|---|
| 18.1 ★ | Define tu uso y tu presupuesto | 35 |
| 18.2 ★ | Compatibilidad: PCIe, tamaño, fuente y cuello de botella con la CPU | 45 |
| 18.3 ★ | Leer reseñas y pruebas de rendimiento (*benchmarks*) | 45 |
| 18.4 | Monitor: 1080p, 1440p, 4K, Hz, G-SYNC y FreeSync | 40 |
| 18.5 | Instalación paso a paso | 45 |
| 18.6 | Mantenimiento, temperaturas y garantía | 35 |

Actividad (60 min): «Asistente de elección» con 3 configuraciones. Quiz (25 min). **Examen del Nivel 4 (45 min).**

### NIVEL 5 · Software y controladores — 21 h 30 min
Objetivos: describir el camino del software del juego al píxel; gestionar drivers; comparar DirectX, Vulkan y OpenGL; explicar CUDA; entender DLSS y la IA en la GPU.

#### M19. Controladores (drivers) — 4 h 25 min
| # | Lección | Min |
|---|---|---|
| 19.1 ★ | Qué es un controlador y qué hace | 40 |
| 19.2 ★ | Del juego al píxel: aplicación → API → driver → GPU | 45 |
| 19.3 | Drivers Game Ready y Studio; de GeForce Experience a la NVIDIA App | 40 |
| 19.4 | Instalar, actualizar y hacer una instalación limpia | 40 |
| 19.5 | Linux y los controladores de código abierto | 35 |

Actividad (40 min): diagrama de capas. Quiz (25 min).

#### M20. APIs gráficas y motores — 5 h 15 min
| # | Lección | Min |
|---|---|---|
| 20.1 ★ | Qué es una API gráfica | 35 |
| 20.2 | OpenGL, la veterana | 40 |
| 20.3 ★ | DirectX 11, DirectX 12 y DXR | 45 |
| 20.4 | Vulkan y Metal | 40 |
| 20.5 | Motores de juego: Unreal y Unity | 40 |
| 20.6 | Shaders: pequeños programas para la GPU | 45 |

Actividad (45 min): editor de shaders con WebGL. Quiz (25 min).

#### M21. CUDA y la programación de GPU — 4 h 55 min
| # | Lección | Min |
|---|---|---|
| 21.1 ★ | Qué es CUDA y por qué es el «foso» de NVIDIA | 45 |
| 21.2 | Hilos, bloques y mallas, con pseudocódigo en español | 50 |
| 21.3 | Bibliotecas: cuBLAS, cuDNN, TensorRT, NCCL | 40 |
| 21.4 ★ | Alternativas: ROCm, oneAPI, OpenCL, Triton | 40 |
| 21.5 | GPU en la nube y herramientas para desarrolladores | 35 |

Actividad (60 min): simulador de hilos y bloques. Quiz (25 min).

#### M22. IA en la GPU y tecnologías RTX — 6 h 10 min
| # | Lección | Min |
|---|---|---|
| 22.1 ★ | Redes neuronales en una lección | 50 |
| 22.2 ★ | Entrenamiento frente a inferencia | 45 |
| 22.3 ★ | Modelos de lenguaje grandes y GPU: memoria, tokens y clústeres | 50 |
| 22.4 ★ | DLSS: superresolución y generación de fotogramas | 45 |
| 22.5 | Reflex, latencia y NVIDIA Broadcast | 35 |
| 22.6 | La competencia: FSR (AMD) y XeSS (Intel) | 35 |
| 22.7 | IA local: ejecutar modelos en tu propia PC | 40 |

Actividad (45 min): calculadora de VRAM para modelos de IA. Quiz (25 min). **Examen del Nivel 5 (45 min).**

### NIVEL 6 · Cómo NVIDIA gana dinero y cómo se organiza — 20 h 50 min
Objetivos: leer ingresos por segmento; explicar el alto margen; describir organización y cultura; analizar estrategia, competencia, riesgos y escenarios con pensamiento crítico.

#### M23. Cómo gana dinero NVIDIA — 5 h 30 min
| # | Lección | Min |
|---|---|---|
| 23.1 ★ | Leer un informe anual (10-K) sin miedo | 45 |
| 23.2 ★ | Segmentos: Data Center, Gaming, Professional Visualization, Automotive, OEM | 45 |
| 23.3 ★ | Evolución de ingresos (años fiscales 2016–2026), con gráfico | 45 |
| 23.4 | Margen bruto: por qué es tan alto | 40 |
| 23.5 | Chips, sistemas, redes, software y nube (AI Enterprise, DGX Cloud) | 40 |
| 23.6 | Los clientes: hiperescaladores y concentración de clientes | 40 |

Actividad (50 min): estado de resultados simplificado. Quiz (25 min).

#### M24. Organización interna — 4 h 20 min
| # | Lección | Min |
|---|---|---|
| 24.1 ★ | Jensen Huang y un liderazgo de estructura plana | 40 |
| 24.2 | Las áreas: ingeniería de hardware y software, ventas, operaciones | 40 |
| 24.3 | Cultura: «la misión es el jefe» y aprender de los fracasos | 35 |
| 24.4 | Investigación y desarrollo: cuánto invierte y en qué | 40 |
| 24.5 | Adquisiciones: Mellanox (2020), el intento con Arm y otras | 40 |

Actividad (40 min): organigrama simplificado. Quiz (25 min).

#### M25. Estrategia y competencia — 5 h 35 min
| # | Lección | Min |
|---|---|---|
| 25.1 ★ | Estrategia de plataforma: hardware + software + ecosistema | 45 |
| 25.2 ★ | Ventajas defensivas: CUDA, NVLink, redes (InfiniBand, Spectrum-X) | 45 |
| 25.3 | Competencia en videojuegos: AMD Radeon e Intel Arc | 40 |
| 25.4 ★ | Competencia en IA: AMD Instinct, chips propios (TPU, Trainium, MTIA, Maia) y *startups* | 50 |
| 25.5 | Riesgos: regulación, antimonopolio, dependencia de TSMC y ciclos | 40 |
| 25.6 | En la bolsa: acciones, *splits* y capitalización de mercado | 45 |

Actividad (45 min): FODA de NVIDIA. Quiz (25 min).

#### M26. El futuro — 4 h 40 min
| # | Lección | Min |
|---|---|---|
| 26.1 | «Fábricas de IA» y centros de datos gigantes | 40 |
| 26.2 | Autos y robótica: DRIVE, Isaac, Omniverse y robots humanoides | 45 |
| 26.3 ★ | Energía: el gran límite | 40 |
| 26.4 | Fotónica, empaquetado 3D y computación cuántica | 40 |
| 26.5 ★ | ¿Burbuja o revolución? Debate con varias posturas | 45 |

Actividad (45 min): escenario a 2030. Quiz (25 min). **Examen del Nivel 6 (45 min).**

### NIVEL 7 · Otras compañías de tecnología — 35 h 35 min
Objetivos: para cada una de las 10 empresas, explicar qué hace, cómo gana dinero, cómo se organiza y cómo se relaciona con NVIDIA y con las demás; dibujar el mapa del ecosistema. **Ficha fija** por empresa: fundación y personas clave, productos, ingresos por segmento (con fecha), modelo de negocio, organización y relación con NVIDIA.

#### M27. Cómo analizar una empresa tecnológica — 3 h 40 min
| # | Lección | Min |
|---|---|---|
| 27.1 ★ | Modelos de negocio: hardware, software, suscripción, publicidad, nube, plataforma | 45 |
| 27.2 ★ | Ingresos por segmento, margen y flujo de caja | 45 |
| 27.3 | Estructuras: funcional, divisional y *holding* | 40 |
| 27.4 | La ficha de empresa del curso | 30 |

Actividad (40 min): ficha de NVIDIA. Quiz (20 min).

#### M28. AMD e Intel — 5 h 50 min
| # | Lección | Min |
|---|---|---|
| 28.1 ★ | AMD: historia, Lisa Su y el regreso con Ryzen | 40 |
| 28.2 | AMD: segmentos, Xilinx y los chips de consolas | 40 |
| 28.3 | AMD: una empresa *fabless* que depende de TSMC | 35 |
| 28.4 ★ | Intel: historia, x86, Noyce y Moore | 40 |
| 28.5 | Intel: cómo gana dinero; IDM 2.0 e Intel Foundry | 45 |
| 28.6 | Intel: la crisis, la reestructuración y las inversiones de 2025 | 40 |
| 28.7 ★ | Comparativa NVIDIA–AMD–Intel | 40 |

Actividad (45 min). Quiz (25 min).

#### M29. Samsung, TSMC y los socios silenciosos — 5 h 10 min
| # | Lección | Min |
|---|---|---|
| 29.1 | Samsung: el *chaebol* y Samsung Electronics | 40 |
| 29.2 ★ | Samsung: memoria, celulares, pantallas y *foundry* | 45 |
| 29.3 | Samsung y NVIDIA: HBM y GDDR | 35 |
| 29.4 ★ | TSMC como negocio: clientes e ingresos por nodo y por plataforma | 45 |
| 29.5 | TSMC: organización y la regla de no competir con sus clientes | 35 |
| 29.6 | SK hynix, Micron y ASML | 40 |

Actividad (45 min). Quiz (25 min).

#### M30. Apple y Microsoft — 5 h 10 min
| # | Lección | Min |
|---|---|---|
| 30.1 ★ | Apple: hardware + servicios = ecosistema | 40 |
| 30.2 | Apple: ingresos por producto; Apple Silicon y TSMC | 45 |
| 30.3 | Apple: organización funcional y secretismo | 35 |
| 30.4 ★ | Microsoft: Windows, Office, Azure, Xbox, LinkedIn | 40 |
| 30.5 | Microsoft: segmentos y la alianza con OpenAI | 45 |
| 30.6 | Microsoft y NVIDIA: Azure, DirectX y chips Maia | 35 |

Actividad (45 min). Quiz (25 min).

#### M31. Google (Alphabet) y Amazon — 5 h 15 min
| # | Lección | Min |
|---|---|---|
| 31.1 | Alphabet: Google y las «otras apuestas» | 40 |
| 31.2 ★ | Google: publicidad, búsqueda, YouTube y Cloud | 45 |
| 31.3 | Google: TPU, DeepMind y Android | 40 |
| 31.4 ★ | Amazon: comercio, Prime, AWS y publicidad | 40 |
| 31.5 | Por qué AWS genera gran parte de la utilidad de Amazon | 40 |
| 31.6 | Amazon: equipos pequeños, chips Trainium y Graviton, y la relación con NVIDIA | 40 |

Actividad (45 min). Quiz (25 min).

#### M32. Meta y Tesla — 5 h 10 min
| # | Lección | Min |
|---|---|---|
| 32.1 ★ | Meta: Facebook, Instagram, WhatsApp y la publicidad | 40 |
| 32.2 | Meta: Reality Labs, Llama y la inversión en GPU | 45 |
| 32.3 | Meta: organización y chips MTIA | 35 |
| 32.4 ★ | Tesla: autos eléctricos, energía y software | 40 |
| 32.5 | Tesla: cómo gana dinero (márgenes y créditos regulatorios) | 40 |
| 32.6 | Tesla: conducción autónoma, Dojo, Optimus y compra de GPU | 40 |

Actividad (45 min). Quiz (25 min).

#### M33. El gran mapa del ecosistema — 4 h 35 min
| # | Lección | Min |
|---|---|---|
| 33.1 ★ | Proveedores, clientes y competidores a la vez («coopetencia») | 45 |
| 33.2 ★ | Flujos de dinero: de ASML hasta el usuario final | 45 |
| 33.3 | La carrera de la IA: cuánto invierten los gigantes | 40 |
| 33.4 | Tendencias 2026–2030 | 40 |
| 33.5 | Carreras profesionales en el ecosistema | 35 |

Actividad (45 min): mapa interactivo de relaciones entre las 11 empresas. Quiz (25 min). **Examen del Nivel 7 (45 min).**

---

## 3. Resumen de duraciones

| Módulo | Lecc. | Min lecc. | Activ. | Quiz | Total |
|---|---|---|---|---|---|
| M1 | 7 | 280 | 45 | 25 | 5 h 50 |
| M2 | 7 | 300 | 45 | 25 | 6 h 10 |
| M3 | 6 | 230 | 40 | 25 | 4 h 55 |
| M4 | 8 | 325 | 45 | 25 | 6 h 35 |
| M5 | 6 | 245 | 40 | 25 | 5 h 10 |
| M6 | 8 | 350 | 50 | 30 | 7 h 10 |
| M7 | 6 | 240 | 40 | 25 | 5 h 05 |
| M8 | 6 | 265 | 45 | 25 | 5 h 35 |
| M9 | 6 | 245 | 45 | 25 | 5 h 15 |
| M10 | 5 | 205 | 40 | 25 | 4 h 30 |
| M11 | 6 | 255 | 40 | 25 | 5 h 20 |
| M12 | 7 | 295 | 45 | 25 | 6 h 05 |
| M13 | 6 | 255 | 45 | 25 | 5 h 25 |
| M14 | 6 | 250 | 50 | 25 | 5 h 25 |
| M15 | 6 | 245 | 40 | 25 | 5 h 10 |
| M16 | 7 | 270 | 45 | 25 | 5 h 40 |
| M17 | 5 | 195 | 40 | 25 | 4 h 20 |
| M18 | 6 | 245 | 60 | 25 | 5 h 30 |
| M19 | 5 | 200 | 40 | 25 | 4 h 25 |
| M20 | 6 | 245 | 45 | 25 | 5 h 15 |
| M21 | 5 | 210 | 60 | 25 | 4 h 55 |
| M22 | 7 | 300 | 45 | 25 | 6 h 10 |
| M23 | 6 | 255 | 50 | 25 | 5 h 30 |
| M24 | 5 | 195 | 40 | 25 | 4 h 20 |
| M25 | 6 | 265 | 45 | 25 | 5 h 35 |
| M26 | 5 | 210 | 45 | 25 | 4 h 40 |
| M27 | 4 | 160 | 40 | 20 | 3 h 40 |
| M28 | 7 | 280 | 45 | 25 | 5 h 50 |
| M29 | 6 | 240 | 45 | 25 | 5 h 10 |
| M30 | 6 | 240 | 45 | 25 | 5 h 10 |
| M31 | 6 | 245 | 45 | 25 | 5 h 15 |
| M32 | 6 | 240 | 45 | 25 | 5 h 10 |
| M33 | 5 | 205 | 45 | 25 | 4 h 35 |
| Exámenes de nivel (7 × 45 min) | | | | | 5 h 15 |
| Proyecto final + examen final | | | | | 7 h 30 |
| **Total** | **199** | | | | **187 h 35 min** |

---

## 4. Evaluación

| Evaluación | Cantidad | Formato | Aprobación |
|---|---|---|---|
| Mini-quiz de lección | 199 (5 preguntas c/u) | Opción múltiple, verdadero/falso, ordenar pasos, numérica | Formativo, repetible |
| Quiz de módulo | 33 (15–20 al azar de un banco de 30–40) | Igual, más señalar en diagrama | **70 %** |
| Examen de nivel | 7 (30 preguntas, 45 min) | Mezcla del nivel | **70 %** |
| Examen final | 1 (50 preguntas, 90 min) | Todo el curso | **75 %** |
| Proyecto final | 1 (6 h) | Entregable autoevaluado con rúbrica | **≥ 12/20** |

**Proyecto final (elegir uno):** A. «El viaje completo de una GPU» · B. «Asesor de compra» · C. «Analista del ecosistema».
**Rúbrica (20 puntos):** exactitud técnica (5), fuentes y fechas (4), claridad y estructura (4), análisis crítico (4), presentación visual (3), con descriptores de 4 niveles.
**Certificado:** al aprobar los 33 quizzes, los 7 exámenes de nivel, el examen final y el proyecto; imprimible, con nombre y fecha. **Insignias** por nivel y combinadas («Ingeniero de silicio»: Niveles 2 + 3; «Analista»: Niveles 6 + 7).

---

## 5. Funciones de la web

HTML + CSS + JavaScript **sin frameworks ni CDN**; funciona con doble clic en `index.html` y en GitHub Pages. Rutas con `#`.

- **Buscador:** índice en memoria (títulos, texto, glosario, empresas); sin mayúsculas ni acentos; tolerancia a 1 error; inicio de palabra; sinónimos («tarjeta de video / gráfica / GPU», «controlador / driver», «oblea / *wafer*»); resultados en vivo y página con filtros; tecla `/`.
- **Progreso:** `localStorage` clave `ecosistema-progreso-v1` con versión y `try/catch` (modo en memoria si falla); lecciones, puntajes, insignias, «Continuar»; panel «Mi progreso»; exportar, importar y reiniciar.
- **Quizzes:** retroalimentación inmediata con enlace a la lección; preguntas y opciones barajadas; numéricas con coma o punto y ±2 %.
- **Responsive:** móvil primero, cortes 600/960 px, barra inferior, objetivos ≥ 44 px, tablas con desplazamiento interno, sin desplazamiento horizontal, hoja de impresión.
- **Modo claro/oscuro:** variables en `:root`, `prefers-color-scheme` + botón (`data-theme`), script en `<head>` sin destello, SVG con `currentColor`.
- **Herramientas interactivas (14):** 1 Desarma una tarjeta · 2 CPU contra GPU · 3 Densidad de transistores · 4 Ancho de banda · 5 Rayos 2D · 6 Fuente y costo eléctrico · 7 Chips por oblea y rendimiento · 8 Litografía animada · 9 Dirige una fab · 10 Mapa de la cadena de suministro · 11 Desglose de costo · 12 Asistente de elección · 13 Editor de shaders (WebGL) y simulador de hilos CUDA · 14 VRAM para modelos de IA y mapa del ecosistema.
- **Secciones extra:** glosario (~200 términos), fichas de 11 empresas, línea de tiempo 1968–2026, tabla de arquitecturas de NVIDIA, personas clave, «Fuentes y fechas de los datos».
- **Accesibilidad y solo español:** `lang="es"`, saltar al contenido, teclado, `aria-live`, contraste AA, `prefers-reduced-motion`; textos de interfaz en `datos/interfaz.js`.

## 6. Estructura de archivos

```
sitios/ecosistema-tecnologia/
├── index.html · estilos.css · LEEME.md · icono.svg
├── js/ app.js · progreso.js · buscador.js · quizzes.js · herramientas.js · simuladores.js · mapa.js
├── datos/ interfaz.js · curso.js · modulo-01.js … modulo-33.js · glosario.js · empresas.js · linea-tiempo.js · personas.js · fuentes.js
└── pruebas/ cargar.js · pruebas-calculos.js · pruebas-datos.js · revisar-idioma.js · pruebas-navegador.js
```

## 7. Pruebas antes de subir

1. `pruebas-calculos.js`: ancho de banda, chips por oblea, fuente de poder, VRAM y costos.
2. `pruebas-datos.js`: 199 lecciones, 33 módulos, 5 preguntas por mini-quiz, bancos ≥ 30, duraciones = 187 h 35 min, enlaces, cifras con fecha y fuente.
3. `revisar-idioma.js`: sin inglés fuera de los nombres propios permitidos.
4. `pruebas-navegador.js` (Playwright): todas las rutas sin errores, celular 390×844 y PC 1366×768 sin desplazamiento horizontal, tema, progreso, buscador, quizzes y herramientas.
5. `LEEME.md` raíz actualizado; commit y push.

## 8. Fases de construcción

1. Base de la web y Nivel 1. 2. Nivel 2. 3. Nivel 3. 4. Niveles 4 y 5. 5. Nivel 6. 6. Nivel 7. 7. Secciones extra, proyecto final, examen, certificado y pruebas completas; subida.
