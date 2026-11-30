registrarModulo({
  id: 21, nivel: 5, quizMin: 25,
  titulo: "CUDA y la programación de GPU",
  desc: "CUDA convirtió a las GPU en computadoras de uso general y es la base del dominio de NVIDIA en IA. Aquí entiendes cómo se programa una GPU con hilos, bloques y mallas, qué bibliotecas usan los científicos e ingenieros, qué alternativas existen y cómo se usan las GPU en la nube.",
  objetivos: ["Explicar por qué CUDA es el «foso» competitivo de NVIDIA.", "Describir el modelo de programación con kernels, hilos, bloques y mallas.", "Identificar bibliotecas clave de CUDA y su uso.", "Comparar CUDA con ROCm, oneAPI, OpenCL y Triton.", "Describir cómo se rentan GPU en la nube."],
  actividad: { min: 60, titulo: "Simulador de hilos y bloques", herramienta: "shaders",
    texto: "En la segunda parte de la herramienta «Editor de shaders y simulador de hilos CUDA», experimenta con distintos tamaños de lista (N) y de bloque. Para cada combinación anota cuántos bloques se lanzan, cuántos hilos sobran y el índice global del último hilo.",
    pasos: ["N = 50 con 16 hilos por bloque.", "N = 64 con 32 hilos por bloque.", "N = 100 con 32 hilos por bloque.", "N = 256 con 8 hilos por bloque.", "Explica por qué se usa «si i < N» en el kernel."],
    solucion: "N = 50, bloque 16: 4 bloques, 64 hilos, sobran 14; último índice 63. N = 64, bloque 32: 2 bloques, sobran 0; último 63. N = 100, bloque 32: 4 bloques (128 hilos), sobran 28; último 127. N = 256, bloque 8: 32 bloques, sobran 0; último 255. Se usa «si i < N» porque el número de hilos se redondea hacia arriba al múltiplo del tamaño del bloque; los hilos sobrantes no deben leer ni escribir fuera de la lista, o el programa fallaría o escribiría datos basura." },
  lecciones: [
["21.1", "Qué es CUDA y por qué es el «foso» de NVIDIA", 45, true, `
? Si AMD hiciera mañana una GPU más rápida que la de NVIDIA, ¿las empresas de IA cambiarían de inmediato?
> Describir los componentes de la plataforma CUDA.
> Explicar qué es un foso competitivo y por qué CUDA lo es.
> Analizar los límites de esa ventaja.
## Mucho más que un lenguaje
**CUDA** (lección 4.4) no es solo una forma de programar: es una **plataforma** completa:
- un **modelo de programación** (kernels, hilos, bloques, memoria);
- **compiladores** (nvcc) y extensiones para C, C++, Fortran y Python;
- **bibliotecas** optimizadas (cuBLAS, cuDNN, TensorRT, NCCL, cuFFT y cientos más, agrupadas como CUDA-X);
- **herramientas** para depurar y medir rendimiento (Nsight);
- **controladores** y soporte en todas las GPU de NVIDIA desde 2006;
- documentación, cursos (como los del Instituto de Aprendizaje Profundo de NVIDIA), foros y conferencias.
## Qué es un «foso»
En estrategia de negocios, un **foso** (*moat*), como el agua alrededor de un castillo, es una ventaja que impide a los competidores quitarle clientes a una empresa. Puede ser una marca, una patente, costos más bajos o un ecosistema difícil de copiar.
## Por qué CUDA es un foso
- **Casi 20 años de software:** millones de líneas de código científico, de IA y de empresas están escritas para CUDA.
- **Las herramientas de IA nacieron en CUDA:** PyTorch (Meta, 2016), TensorFlow (Google, 2015) y JAX funcionan primero y mejor en GPU de NVIDIA; muchas optimizaciones nuevas aparecen primero ahí.
- **Talento:** millones de desarrolladores aprendieron CUDA en la universidad o en su trabajo.
- **Rendimiento probado:** NVIDIA optimiza sus bibliotecas para cada nueva GPU antes de lanzarla.
- **Costo de cambiar:** pasar a otra plataforma implica reescribir, probar y validar programas, con riesgo de errores y semanas o meses de trabajo. Si la GPU de la competencia no es mucho mejor o más barata, no compensa.
## Los límites del foso
- Muchos desarrolladores **no programan CUDA directamente**: usan PyTorch u otros marcos. Si esos marcos funcionan bien en otras GPU, el foso se reduce.
- Hay alternativas como **ROCm** (AMD), **oneAPI** (Intel) y **Triton** (OpenAI) (lección 21.4).
- Los gigantes de la nube crean chips propios con su propio software (TPU con JAX, Trainium con Neuron).
- Los reguladores vigilan si NVIDIA usa su posición para excluir a competidores (lección 25.5). En 2024, NVIDIA ajustó las condiciones de licencia de CUDA para prohibir traducir sus programas para ejecutarlos en otro hardware, lo que generó debate.
Aun así, en 2025 la gran mayoría del entrenamiento y la inferencia de IA del mundo seguía corriendo sobre CUDA.
! Foso competitivo de CUDA | Ventaja difícil de copiar: casi 20 años de software, bibliotecas, herramientas, talento y marcos de IA optimizados primero para GPU de NVIDIA. Cambiar de plataforma cuesta tiempo y riesgo, aunque el foso se reduce si PyTorch y otros marcos funcionan bien en otras GPU.
@ En nuestra historia, una startup de IA en Guadalajara compra «RTX Ejemplo» para sus primeras pruebas porque todo su código usa PyTorch con CUDA. Cambiar a otra marca le exigiría semanas de pruebas.
# El Instituto de Aprendizaje Profundo | NVIDIA ofrece cursos en línea y presenciales a través de su Deep Learning Institute (DLI), con certificaciones en CUDA, IA y ciencia de datos, y colabora con universidades para enseñar programación de GPU. Es parte de su estrategia para formar desarrolladores en su plataforma. | Sitio del NVIDIA Deep Learning Institute (nvidia.com/dli).
% Componentes de la plataforma CUDA | 2025 | Documentación de NVIDIA
| Componente | Ejemplo |
| Modelo de programación | Kernels, hilos, bloques, mallas |
| Compilador | nvcc |
| Bibliotecas | cuBLAS, cuDNN, TensorRT, NCCL |
| Herramientas | Nsight Systems, Nsight Compute |
| Formación | Deep Learning Institute |
~ «Toda la IA se programa directamente en CUDA.» La mayoría usa marcos como PyTorch que llaman a CUDA por dentro.
~ «El foso de CUDA es imposible de cruzar.» Se puede reducir con buenas alternativas y marcos portables.
~ «CUDA es solo un lenguaje de programación.» Es una plataforma con bibliotecas, herramientas y comunidad.
^ ¿Es bueno para la industria que CUDA domine? | Sí: dio herramientas maduras y estables que aceleraron la IA. ; No: ata a todos a un solo proveedor y le da poder de precio. ; Depende: es bueno mientras existan alternativas reales y competencia.
* Escribe tres razones por las que una empresa seguiría usando GPU de NVIDIA aunque otra marca ofreciera un chip un 20 % más rápido. Luego, una razón por la que sí cambiaría. | Seguiría: su código y sus herramientas ya funcionan con CUDA; sus ingenieros saben CUDA; las bibliotecas de NVIDIA están optimizadas y probadas. Cambiaría: si el ahorro fuera muy grande (por ejemplo, mucho más barato o con más memoria) y sus marcos (PyTorch) funcionaran bien en la otra plataforma sin reescribir.
Q: ¿Qué es un foso competitivo? | Un río | *Una ventaja que impide a los competidores quitar clientes a una empresa | Un tipo de chip | Una fábrica | Como el agua alrededor de un castillo.
Q: ¿Cuál de estos NO es parte de la plataforma CUDA? | El compilador nvcc | Las bibliotecas cuDNN | Las herramientas Nsight | *El sistema operativo Windows | Windows es de Microsoft.
VF: PyTorch y TensorFlow funcionaron primero y mejor en GPU de NVIDIA. | V | Por eso el ecosistema de IA creció sobre CUDA.
Q: ¿Por qué cambiar de CUDA a otra plataforma es costoso? | Porque es ilegal | *Porque hay que reescribir, probar y validar programas, con riesgo de errores | Porque las otras GPU no existen | Porque CUDA es gratis | Es un costo de cambio.
Q: ¿Qué reduce el foso de CUDA? | Más programas en CUDA | *Que marcos como PyTorch funcionen bien en otras GPU | Que NVIDIA venda más | Que se use más C | La portabilidad reduce el costo de cambiar.
= CUDA es una plataforma: modelo, compiladores, bibliotecas, herramientas y formación.
= Un foso es una ventaja difícil de copiar.
= CUDA lo es por su software acumulado, el talento y el costo de cambiar.
= Se reduce si los marcos funcionan bien en otras GPU o con chips propios.
= En 2025, la mayor parte de la IA seguía corriendo sobre CUDA.
& CUDA, foso competitivo, PyTorch, TensorFlow, CUDA-X, Nsight, costo de cambio
`],
["21.2", "Hilos, bloques y mallas, con pseudocódigo en español", 50, false, `
? ¿Cómo se le dice a una GPU que sume un millón de pares de números a la vez?
> Describir el modelo de programación de CUDA: kernel, hilo, bloque y malla.
> Calcular el índice global de un hilo.
> Leer un ejemplo de suma de vectores en pseudocódigo.
## El problema
Queremos sumar dos listas de N números: c[i] = a[i] + b[i], para i desde 0 hasta N − 1. En una CPU se haría con un ciclo que recorre la lista uno por uno. En una GPU, lanzamos **un hilo por cada elemento** y todos trabajan al mismo tiempo.
## Las piezas
- **Kernel:** la función que ejecuta cada hilo. Es igual para todos.
- **Hilo** (*thread*): una ejecución del kernel; sabe cuál es «su» elemento gracias a sus índices.
- **Bloque** (*block*): un grupo de hilos (por ejemplo, 256) que se ejecuta en un mismo SM y puede compartir memoria rápida y sincronizarse.
- **Malla** (*grid*): el conjunto de todos los bloques lanzados para una tarea.
Cada hilo conoce tres datos:
- **threadIdx:** su número dentro del bloque (0, 1, 2…).
- **blockIdx:** el número de su bloque.
- **blockDim:** cuántos hilos tiene cada bloque.
Su **índice global** es: **i = blockIdx × blockDim + threadIdx**.
## La suma en pseudocódigo
Así se vería, escrito en español en lugar de C++:
- **kernel sumar(a, b, c, N):**
- i ← número de bloque × tamaño del bloque + número de hilo
- **si** i < N **entonces** c[i] ← a[i] + b[i]
- **en la CPU (programa principal):**
- reservar memoria en la GPU para a, b y c
- copiar a y b de la RAM a la VRAM
- bloques ← redondear hacia arriba (N ÷ 256)
- lanzar sumar con «bloques» bloques de 256 hilos
- copiar c de la VRAM a la RAM
## ¿Por qué «si i < N»?
Si N = 1.000 y cada bloque tiene 256 hilos, hacen falta 4 bloques (1.024 hilos). Los 24 hilos sobrantes tendrían índices de 1.000 a 1.023, fuera de la lista. La condición evita que lean o escriban donde no deben. Pruébalo con el simulador de la herramienta 13.
## Cómo lo ejecuta la GPU
La GPU reparte los **bloques** entre sus SM. Cada SM divide su bloque en **warps** de 32 hilos (lección 6.2) y los ejecuta. Si hay más bloques que SM, se van ejecutando a medida que los SM se liberan. El programador no decide en qué SM corre cada bloque: eso permite que el **mismo programa** funcione en una GPU pequeña o en una enorme, solo que más rápido en la grande.
## Memoria: el detalle importante
Copiar datos entre la RAM y la VRAM por PCIe es lento comparado con el cálculo. Los buenos programas:
- copian los datos **una vez** y hacen muchos cálculos sobre ellos;
- usan la **memoria compartida** del bloque para reutilizar datos (por ejemplo, en la multiplicación de matrices);
- leen la memoria en patrones ordenados (hilos vecinos leyendo datos vecinos) para aprovechar el ancho de banda.
! Kernel, hilo, bloque y malla | Un kernel es la función que ejecuta cada hilo. Los hilos se agrupan en bloques (que comparten memoria en un SM) y los bloques forman la malla. Cada hilo calcula su índice global como blockIdx × blockDim + threadIdx y comprueba que no se salga de los datos.
@ Un estudiante escribe su primer kernel en la «RTX Ejemplo»: suma dos listas de 10 millones de números. Lanza 39.063 bloques de 256 hilos; la suma tarda menos de un milisegundo, pero copiar los datos por PCIe tarda más.
# El ejemplo clásico | La guía oficial de programación de CUDA de NVIDIA usa como primer ejemplo la suma de vectores (VecAdd), donde cada hilo calcula un elemento con el índice blockIdx.x × blockDim.x + threadIdx.x. Es el «hola, mundo» de la programación de GPU. | NVIDIA, «CUDA C++ Programming Guide».
% Cálculo de bloques e índices | Cálculo propio | Bloques = redondear hacia arriba (N ÷ tamaño del bloque)
| N | Hilos por bloque | Bloques | Hilos sobrantes |
| 1.000 | 256 | 4 | 24 |
| 50 | 16 | 4 | 14 |
| 1.000.000 | 256 | 3.907 | 192 |
| 4.096 | 512 | 8 | 0 |
~ «Cada hilo hace un trabajo distinto con un programa distinto.» Todos ejecutan el mismo kernel con datos distintos.
~ «El programador decide en qué núcleo corre cada hilo.» La GPU reparte los bloques automáticamente.
~ «Lo lento es el cálculo.» Muchas veces lo lento es copiar datos por PCIe.
* Calcula el índice global del hilo 5 del bloque 3 si cada bloque tiene 128 hilos. ¿Cuántos bloques necesitas para N = 1.000.000 con 256 hilos por bloque? | Índice: 3 × 128 + 5 = 389. Bloques: 1.000.000 ÷ 256 = 3.906,25 → 3.907 bloques.
N: ¿Cuál es el índice global del hilo 10 del bloque 2 si cada bloque tiene 256 hilos? | 522 | 0 | | 2 × 256 + 10 = 522.
N: ¿Cuántos bloques de 256 hilos hacen falta para N = 1.000? (redondea hacia arriba) | 4 | 0 | bloques | 1.000 ÷ 256 = 3,9 → 4.
Q: ¿Qué es un kernel en CUDA? | El núcleo de Linux | *La función que ejecuta cada hilo en la GPU | Una tarjeta | Un tipo de memoria | Es igual para todos los hilos.
VF: Los hilos de un mismo bloque pueden compartir memoria rápida y sincronizarse. | V | Se ejecutan en el mismo SM.
Q: ¿Por qué se pone «si i < N» en el kernel? | Por estética | *Para que los hilos sobrantes no lean ni escriban fuera de los datos | Para que vaya más rápido | Porque lo exige Windows | El número de hilos se redondea hacia arriba.
= Un kernel se ejecuta en muchos hilos a la vez.
= Los hilos forman bloques y los bloques forman la malla.
= Índice global = blockIdx × blockDim + threadIdx.
= La GPU reparte los bloques entre sus SM automáticamente.
= Copiar datos es costoso: conviene copiar poco y calcular mucho.
& kernel, hilo, bloque, malla, threadIdx, blockIdx, memoria compartida, cudaMemcpy
`],
["21.3", "Bibliotecas: cuBLAS, cuDNN, TensorRT, NCCL", 40, false, `
? Si casi nadie escribe kernels de CUDA a mano, ¿quién hace que la IA corra tan rápido en las GPU?
> Identificar las bibliotecas principales de CUDA y su función.
> Explicar por qué las bibliotecas son clave en la ventaja de NVIDIA.
> Relacionar las bibliotecas con los marcos de IA.
## Bibliotecas: código ya optimizado
Escribir un kernel rápido es difícil: hay que conocer los SM, la memoria compartida, los warps y los Tensor Cores de cada generación. Por eso NVIDIA ofrece **bibliotecas**: colecciones de funciones ya optimizadas por sus ingenieros para cada GPU. Un programador llama a «multiplicar matrices» y la biblioteca elige la mejor forma para esa tarjeta. NVIDIA agrupa cientos de ellas bajo el nombre **CUDA-X**.
## Las más importantes
- **cuBLAS:** álgebra lineal básica (multiplicar matrices y vectores). Es el corazón de casi todo cálculo científico y de IA.
- **cuDNN** (2014): operaciones de redes neuronales (convoluciones, normalización, atención). La usan PyTorch, TensorFlow y otros marcos.
- **CUTLASS:** plantillas de código abierto para escribir multiplicaciones de matrices de alto rendimiento.
- **TensorRT:** optimiza modelos ya entrenados para **inferencia**: fusiona operaciones, usa formatos pequeños (FP8, FP4, INT8) y genera código para la GPU concreta. **TensorRT-LLM** se especializa en modelos de lenguaje.
- **NCCL** (*NVIDIA Collective Communications Library*): comunica muchas GPU entre sí (por NVLink y redes) durante el entrenamiento distribuido.
- **cuFFT:** transformadas de Fourier (señales, imágenes, física).
- **cuSPARSE** y **cuSOLVER:** matrices dispersas y sistemas de ecuaciones.
- **RAPIDS** (cuDF, cuML): ciencia de datos y aprendizaje automático clásico en GPU.
- **cuQuantum**, **Modulus**, **Parabricks**: simulación cuántica, física con IA y genómica.
## Los marcos de IA encima
Los científicos de datos suelen usar **marcos** (*frameworks*) como **PyTorch** (de Meta, hoy en la Fundación PyTorch de la Linux Foundation), **TensorFlow** y **JAX** (de Google). Estos marcos llaman por dentro a cuBLAS, cuDNN y NCCL. Así, quien escribe en Python unas pocas líneas para entrenar una red, en realidad está usando años de optimización de NVIDIA. Para servir modelos se usan motores como **vLLM**, **SGLang** o **TensorRT-LLM**, también optimizados para CUDA.
## Por qué importan para la competencia
Cuando NVIDIA lanza una GPU nueva, sus bibliotecas ya están optimizadas para ella **desde el primer día**. Un competidor no solo debe hacer un buen chip: debe ofrecer bibliotecas igual de rápidas y completas para todas esas tareas. Esta es una de las razones del foso de CUDA (lección 21.1). AMD tiene equivalentes en ROCm (rocBLAS, MIOpen, RCCL) e Intel en oneAPI (oneMKL, oneDNN), que mejoran con cada versión.
! Bibliotecas de CUDA | Código ya optimizado por NVIDIA para cada GPU: cuBLAS (matrices), cuDNN (redes neuronales), TensorRT (inferencia), NCCL (comunicación entre GPU), cuFFT y muchas más (CUDA-X). Los marcos de IA como PyTorch las usan por dentro; son clave en la ventaja de NVIDIA.
@ Cuando el estudiante entrena una red en la «RTX Ejemplo» con PyTorch, el 90 % del tiempo de cálculo ocurre dentro de cuBLAS y cuDNN, usando los Tensor Cores de la tarjeta, aunque él solo escribió Python.
# TensorRT-LLM | En octubre de 2023, NVIDIA publicó TensorRT-LLM, una biblioteca de código abierto para acelerar la inferencia de modelos de lenguaje grandes en sus GPU, e indicó mejoras de varias veces en la velocidad de respuesta en la H100 frente a no usarla. | Blog técnico de NVIDIA (octubre de 2023).
% Bibliotecas equivalentes en otras plataformas | 2025 | Documentación de NVIDIA, AMD e Intel
| Tarea | NVIDIA (CUDA) | AMD (ROCm) | Intel (oneAPI) |
| Álgebra lineal | cuBLAS | rocBLAS / hipBLAS | oneMKL |
| Redes neuronales | cuDNN | MIOpen | oneDNN |
| Comunicación entre GPU | NCCL | RCCL | oneCCL |
| Transformadas de Fourier | cuFFT | rocFFT | oneMKL |
~ «Los programas de IA usan las GPU sin bibliotecas.» Casi todos dependen de bibliotecas optimizadas.
~ «Basta con un chip rápido para competir.» También hacen falta bibliotecas igual de buenas.
~ «PyTorch es de NVIDIA.» Lo creó Meta y hoy está en la Fundación PyTorch; usa CUDA por dentro.
* Relaciona cada tarea con su biblioteca: a) servir un modelo de lenguaje rápido; b) entrenar con 1.000 GPU que se pasan datos; c) multiplicar matrices enormes; d) analizar una tabla de datos gigante en GPU. | a) TensorRT-LLM; b) NCCL; c) cuBLAS; d) RAPIDS (cuDF).
Q: ¿Para qué sirve cuBLAS? | Para codificar video | *Para álgebra lineal, como multiplicar matrices | Para enfriar la GPU | Para instalar drivers | Es la base de la IA y la ciencia.
Q: ¿Qué biblioteca optimiza modelos ya entrenados para inferencia? | NCCL | cuFFT | *TensorRT | RAPIDS | Usa formatos pequeños y fusiona operaciones.
VF: NCCL comunica muchas GPU entre sí durante el entrenamiento distribuido. | V | Por NVLink y redes.
Q: ¿Qué empresa creó PyTorch? | NVIDIA | Google | *Meta | Microsoft | Hoy está en la Fundación PyTorch.
Q: ¿Cómo se llama el equivalente de cuDNN en AMD ROCm? | rocBLAS | *MIOpen | RCCL | oneDNN | oneDNN es de Intel.
= Las bibliotecas traen código optimizado para cada GPU.
= cuBLAS, cuDNN, TensorRT y NCCL son las más importantes para la IA.
= Los marcos como PyTorch las usan por dentro.
= NVIDIA las optimiza desde el primer día de cada GPU.
= AMD e Intel tienen equivalentes que mejoran con cada versión.
& biblioteca, cuBLAS, cuDNN, TensorRT, NCCL, CUDA-X, PyTorch, RAPIDS
`],
["21.4", "Alternativas: ROCm, oneAPI, OpenCL, Triton", 40, true, `
? ¿Qué opciones tienen las empresas que no quieren depender solo de CUDA?
> Describir las plataformas alternativas a CUDA y sus fortalezas.
> Explicar cómo Triton y otros enfoques buscan independizarse del hardware.
> Evaluar el estado de la competencia en software.
## ROCm y HIP (AMD)
**ROCm** (2016) es la plataforma de código abierto de AMD para programar sus GPU (sobre todo las Instinct de centros de datos). Incluye **HIP**, un lenguaje casi idéntico a CUDA: con herramientas como **HIPIFY**, gran parte del código CUDA se puede convertir automáticamente. ROCm tiene bibliotecas equivalentes (rocBLAS, MIOpen, RCCL) y es compatible con PyTorch, JAX y vLLM. Durante años tuvo fama de difícil de instalar y con soporte limitado de tarjetas de consumo; desde 2023 AMD invirtió mucho para mejorarlo, con avances reconocidos por la industria. Grandes clientes como Microsoft, Meta y OpenAI usan GPU AMD Instinct con ROCm para parte de su trabajo.
## oneAPI y SYCL (Intel)
**oneAPI** (2020) es la iniciativa de Intel para programar CPU, GPU y otros aceleradores con un solo modelo, basado en **SYCL**, un estándar abierto de Khronos en C++. Incluye bibliotecas como oneMKL y oneDNN. Intel lo promueve como alternativa abierta; la Fundación UXL (2023), con empresas como Intel, Qualcomm, Arm, Google y Samsung, busca impulsar este enfoque frente a CUDA.
## OpenCL
**OpenCL** (2009, Khronos) fue la primera alternativa abierta (lección 3.5). Sigue disponible en muchos dispositivos, pero perdió relevancia en IA frente a CUDA y a las plataformas más nuevas.
## Triton y los compiladores
**Triton** (lanzado por OpenAI en 2021, de código abierto) es un lenguaje basado en Python para escribir kernels de GPU **sin** pensar en hilos y warps: el compilador se encarga de optimizar. Lo usa PyTorch internamente para generar código, y funciona en GPU de NVIDIA y cada vez más en AMD y otras. La idea: si el código de IA se escribe en un nivel más alto, cambiar de hardware es más fácil. Otros proyectos con objetivos parecidos incluyen el compilador **XLA** (Google, usado por JAX) y **Mojo** (de la empresa Modular).
## Capas de traducción
Proyectos como **ZLUDA** intentaron ejecutar programas CUDA sin cambios en GPU de otras marcas, traduciendo las llamadas. En 2024, NVIDIA incluyó en sus condiciones de licencia una cláusula que prohíbe usar capas de traducción para ejecutar software de CUDA en otro hardware, lo que generó debate.
## ¿Quién va ganando?
En 2025 CUDA seguía dominando, pero:
- PyTorch y los motores de inferencia ya funcionan en AMD con mucho menos esfuerzo que antes;
- las nubes usan sus propios chips con software propio (TPU con JAX/XLA, Trainium con Neuron);
- los compiladores como Triton hacen el código menos dependiente del hardware.
El resultado es que el foso de CUDA existe, pero es **más estrecho** que hace unos años, sobre todo en inferencia.
! Alternativas a CUDA | ROCm/HIP (AMD, código abierto y casi compatible con CUDA), oneAPI/SYCL (Intel, estándar abierto), OpenCL (Khronos) y compiladores de alto nivel como Triton y XLA, que hacen el código de IA menos dependiente del hardware. CUDA domina, pero su ventaja se ha reducido.
@ La startup de Guadalajara prueba su modelo en una GPU AMD rentada en la nube: gracias a PyTorch con ROCm funciona con pocos cambios, aunque necesita ajustar algunos kernels. Decide usar NVIDIA para entrenar y comparar costos para servir el modelo.
# Triton de OpenAI | En julio de 2021, OpenAI publicó Triton, un lenguaje y compilador de código abierto para escribir kernels de GPU en Python con rendimiento cercano al de código CUDA escrito por expertos. Desde PyTorch 2.0 (2023), su compilador usa Triton para generar código para la GPU. | Blog de OpenAI (28 de julio de 2021) y documentación de PyTorch 2.0.
% Plataformas para programar aceleradores | 2025 | Documentación de NVIDIA, AMD, Intel, Khronos y OpenAI
| Plataforma | Empresa u organización | Abierta |
| CUDA | NVIDIA | No (gratuita, propietaria) |
| ROCm / HIP | AMD | Sí |
| oneAPI / SYCL | Intel / Khronos | Sí |
| OpenCL | Khronos | Sí |
| Triton | OpenAI (comunidad) | Sí |
~ «No existe ninguna alternativa a CUDA.» Hay varias, y algunas ya se usan en producción.
~ «Para usar AMD hay que reescribir todo desde cero.» HIP y PyTorch reducen mucho el trabajo.
~ «Las alternativas abiertas ya superaron a CUDA.» CUDA sigue siendo la más completa y usada.
* Haz una tabla con tres alternativas a CUDA: quién la impulsa, qué la hace atractiva y su principal reto. | ROCm (AMD): abierta y casi compatible con CUDA mediante HIP; reto: madurez y soporte en todas las tarjetas. oneAPI (Intel): estándar abierto para varios tipos de chips; reto: pocos usuarios en IA. Triton (OpenAI): kernels en Python, portable; reto: no cubre todo tipo de programas y depende de los compiladores de cada fabricante.
Q: ¿Qué es HIP? | Un monitor | *El lenguaje de ROCm de AMD, casi idéntico a CUDA | Una GPU de Intel | Una biblioteca de video | Con HIPIFY se convierte código CUDA.
Q: ¿Qué empresa lanzó Triton en 2021? | NVIDIA | AMD | *OpenAI | Apple | Es de código abierto.
VF: oneAPI de Intel se basa en SYCL, un estándar abierto de Khronos. | V | Busca programar CPU, GPU y otros aceleradores con un solo modelo.
Q: ¿Por qué Triton reduce la dependencia del hardware? | Porque solo funciona en NVIDIA | *Porque permite escribir kernels en Python de alto nivel y el compilador optimiza para cada GPU | Porque es más caro | Porque usa OpenGL | El código no depende de hilos y warps.
Q: ¿Qué cambió en la licencia de CUDA en 2024? | Se volvió de pago | *Prohibió usar capas de traducción para ejecutar software CUDA en otro hardware | Se volvió abierta | Se dejó de usar | Afectó a proyectos como ZLUDA.
= ROCm/HIP es la alternativa abierta de AMD, casi compatible con CUDA.
= oneAPI/SYCL es la propuesta abierta de Intel.
= OpenCL fue la primera alternativa abierta.
= Triton y XLA hacen el código de IA menos dependiente del hardware.
= CUDA domina, pero su foso es más estrecho que antes.
& ROCm, HIP, oneAPI, SYCL, OpenCL, Triton, XLA, ZLUDA
`],
["21.5", "GPU en la nube y herramientas para desarrolladores", 35, false, `
? ¿Se puede usar una GPU de 30.000 dólares sin comprarla?
> Explicar cómo funciona la renta de GPU en la nube.
> Comparar opciones de nube según el uso.
> Conocer herramientas para empezar a programar GPU sin tener una.
## GPU como servicio
Los grandes proveedores de **nube** (Amazon Web Services, Microsoft Azure, Google Cloud, Oracle Cloud) compran GPU por cientos de miles y las **rentan por hora** dentro de «instancias» (computadoras virtuales). También existen **nubes especializadas en GPU** (CoreWeave, Lambda, Nebius, Crusoe y otras) que surgieron con el auge de la IA. Ventajas:
- no hay que invertir de golpe en hardware caro;
- se puede usar **muchas GPU** solo cuando se necesitan;
- no hay que preocuparse por energía, refrigeración ni mantenimiento.
Desventajas: a largo plazo puede salir más caro que comprar; puede haber **escasez** de GPU disponibles; y los datos viven en servidores de otra empresa.
## Cuánto cuesta (orden de magnitud)
Los precios cambian mucho por proveedor, región, tipo de contrato y momento. En 2023 una H100 en la nube podía costar varios dólares por hora (con contratos de largo plazo más baratos); en 2024–2025 los precios bajaron por la mayor oferta. Una GPU de consumo o una más antigua (como una T4 o L4) se puede rentar por menos de un dólar por hora. Siempre conviene comparar **precio por hora × horas necesarias** frente al costo de comprar.
## Formas de usar la nube
- **Instancias con GPU** (máquinas virtuales completas).
- **Contenedores** con software ya preparado: NVIDIA ofrece el catálogo **NGC** con imágenes de PyTorch, TensorFlow y otros optimizadas.
- **Servicios administrados** para entrenar o servir modelos sin administrar servidores.
- **DGX Cloud** de NVIDIA, que ofrece sus sistemas dentro de las nubes de sus socios.
## Empezar gratis o casi gratis
- **Google Colab** y **Kaggle** ofrecen cuadernos de Python con GPU gratuitas (con límites de tiempo) para aprender.
- Los cursos del **Deep Learning Institute** de NVIDIA incluyen laboratorios en la nube.
- Una GPU de consumo modesta (como una RTX de gama de entrada) basta para aprender CUDA y PyTorch en casa.
## Herramientas para desarrolladores
- **CUDA Toolkit:** compilador, bibliotecas y ejemplos.
- **Nsight Systems** y **Nsight Compute:** muestran en qué se va el tiempo del programa y cómo se usan los SM y la memoria.
- **compute-sanitizer:** detecta errores de memoria en los kernels.
- **Jupyter** y **VS Code:** entornos populares para escribir y probar código.
- **Python con CuPy o Numba:** permiten escribir código de GPU desde Python sin C++.
! GPU en la nube | Proveedores como AWS, Azure, Google Cloud, Oracle y nubes especializadas (CoreWeave, Lambda…) rentan GPU por hora. Permiten usar hardware caro sin comprarlo, a cambio de un costo continuo y de depender de la disponibilidad. Colab y Kaggle ofrecen GPU gratuitas para aprender.
@ La startup de Guadalajara entrena su modelo grande rentando 64 GPU en una nube durante una semana, en lugar de comprarlas. Después lo sirve en GPU más baratas y sigue haciendo pruebas pequeñas en sus «RTX Ejemplo».
# El auge de CoreWeave | CoreWeave, que empezó como una empresa de minería de criptomonedas, se transformó en una nube especializada en GPU de NVIDIA y salió a la bolsa NASDAQ en marzo de 2025. NVIDIA es inversionista de la empresa y uno de sus grandes clientes es Microsoft. | Prospecto de salida a bolsa de CoreWeave (2025).
% ¿Comprar o rentar? (ejemplo) | Ejemplo del curso | Precios ficticios para practicar
| Opción | Costo |
| Comprar una GPU de 30.000 USD | 30.000 USD de inversión + energía y servidor |
| Rentar a 2,5 USD por hora, 8 horas al día, 1 año | 2,5 × 8 × 365 = 7.300 USD |
| Rentar a 2,5 USD por hora, 24 horas al día, 2 años | 2,5 × 24 × 730 = 43.800 USD |
~ «La nube siempre es más barata.» Para uso constante y prolongado, comprar puede salir mejor.
~ «Para aprender CUDA necesitas una GPU de centro de datos.» Una GPU de consumo o Colab bastan.
~ «La nube no tiene GPU físicas.» Son GPU reales en centros de datos, compartidas o dedicadas.
* Calcula cuántas horas de renta a 3 dólares por hora equivalen a comprar una GPU de 25.000 dólares. Si la usas 10 horas diarias, ¿en cuántos días se igualan? | 25.000 ÷ 3 ≈ 8.333 horas. A 10 horas diarias: unos 833 días (más de 2 años). Si la usas poco, conviene rentar; si la usas mucho y por años, comprar (sin contar energía y servidor).
N: Una GPU se renta a 2 dólares por hora. ¿Cuánto cuesta usarla 8 horas diarias durante 30 días? | 480 | 0 | USD | 2 × 8 × 30 = 480.
Q: ¿Qué empresa empezó en la minería de criptomonedas y se volvió una nube de GPU? | Amazon | *CoreWeave | Oracle | Google | Salió a bolsa en 2025.
VF: Google Colab y Kaggle ofrecen GPU gratuitas con límites para aprender. | V | Son cuadernos de Python en la nube.
Q: ¿Para qué sirve Nsight Compute? | Para jugar | *Para analizar cómo usa un kernel los SM y la memoria | Para instalar Windows | Para enfriar | Es una herramienta de perfilado.
Q: ¿Cuál es una desventaja de rentar GPU en la nube? | No hay que comprar hardware | *A largo plazo puede salir más caro y puede haber escasez | Se usan muchas GPU | No hay mantenimiento | Depende del uso.
= Las nubes rentan GPU por hora: AWS, Azure, Google, Oracle y nubes especializadas.
= Rentar evita invertir de golpe; comprar puede convenir con uso intenso y prolongado.
= NVIDIA ofrece contenedores NGC y DGX Cloud.
= Colab, Kaggle y una GPU de consumo bastan para aprender.
= CUDA Toolkit, Nsight, CuPy y Numba son herramientas clave.
& nube, instancia, CoreWeave, NGC, DGX Cloud, Google Colab, Nsight, CuPy
`]
  ],
  extra: `
N: Con 32 hilos por bloque y N = 100, ¿cuántos hilos sobran? | 28 | 0 | hilos | 4 bloques × 32 = 128; 128 − 100 = 28.
Q: ¿En qué parte de la GPU se ejecuta un bloque de hilos? | En la VRAM | *En un SM | En el ventilador | En el conector PCIe | Los bloques se reparten entre los SM.
VF: El mismo programa CUDA puede ejecutarse en una GPU pequeña o en una grande, solo que más rápido en la grande. | V | La GPU reparte los bloques automáticamente.
Q: ¿Qué hace HIPIFY? | Instala drivers | *Convierte automáticamente gran parte del código CUDA a HIP | Mide la temperatura | Compila shaders gráficos | Es una herramienta de AMD.
O: Ordena los pasos del programa principal de una suma de vectores en GPU. | Reservar memoria en la GPU ; Copiar los datos a la VRAM ; Lanzar el kernel ; Copiar el resultado a la RAM | El cálculo ocurre entre las copias.
`
});
