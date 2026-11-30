// M11. IA generativa: imágenes, voz, música y video
registrarModulo({
  id: "m11", n: 11, nivel: 3, titulo: "IA generativa: imágenes, voz, música y video", quizMin: 25, quizN: 15,
  objetivo: "Explicar cómo se generan imágenes, audio y video, y reconocer contenido falso o manipulado.",
  clave: "ia generativa gan difusion texto a imagen voz sintetica clonacion musica video multimodal deepfake marca de agua c2pa",
  labs: ["L22", "L23"], calcs: [],
  actividades: ["En [L22](#/lab/L22) añade ruido paso a paso a una figura y luego genera una desde ruido puro.", "Resuelve los 8 casos de [L23](#/lab/L23) y anota las señales de alerta que aprendiste."],
  evaluacion: "Quiz de 15 preguntas (25 min). Se aprueba con el 70 %. Al aprobar todos los quizzes de M8 a M11 obtienes el certificado del Nivel 3.",
  extra: [
    { t: "emp", p: "Relaciona cada técnica con su idea central.", pares: [["GAN", "Un generador y un discriminador compiten"], ["Difusión", "Aprender a quitar ruido paso a paso"], ["Modelo multimodal", "Procesar texto, imagen y audio juntos"], ["Marca de agua", "Señal oculta que indica contenido generado"]], e: "Cuatro ideas clave del módulo.", lec: "11-8" },
    { t: "om", p: "Ante un audio urgente de un familiar pidiendo dinero, lo más seguro es…", o: ["Colgar y llamar tú al número que ya conoces", "Depositar rápido", "Reenviarlo a todos", "Responder con tus datos bancarios"], c: 0, e: "Verificar por otro canal frena las estafas con voz clonada.", lec: "11-5" }
  ],
  lecciones: [
    {
      id: "11-1", t: "Qué es la IA generativa", d: "Generar frente a clasificar.", min: 30, k: "generativa discriminativa crear contenido",
      preg: "Una IA que dice «esto es un gato» y otra que dibuja un gato que nunca existió, ¿son el mismo tipo de IA?",
      obj: ["Distinguir modelos discriminativos y generativos.", "Enumerar los tipos de contenido que se generan.", "Reconocer usos y riesgos generales."],
      txt: `## Discriminar frente a generar
| | Discriminativo | Generativo |
|---|---|---|
| Pregunta | ¿Qué es esto? | ¿Cómo sería algo nuevo así? |
| Salida | Una etiqueta o un número | Texto, imagen, audio, video, código |
| Ejemplo | Detector de spam | Chatbot, generador de imágenes |

Un modelo **generativo** aprende la **distribución** de los datos: qué aspecto tienen las fotos de gatos, cómo suenan las voces, cómo se escriben los textos. Luego produce **ejemplos nuevos** que se parecen a esa distribución.

## Qué se genera hoy
- **Texto y código**: modelos de lenguaje (módulos 8–10).
- **Imágenes**: a partir de una descripción («una tienda de abarrotes al estilo acuarela»).
- **Voz**: lectura de textos, clonación de voces, traducción con la misma voz.
- **Música**: canciones con letra y voz.
- **Video**: escenas de segundos o minutos a partir de texto o imágenes.
- **3D, moléculas, proteínas**: aplicaciones científicas.

## Usos legítimos
Publicidad para pequeños negocios, ilustración, accesibilidad (lectura en voz alta), doblaje, prototipos de diseño, educación.

## Riesgos generales
Desinformación y deepfakes, estafas, derechos de autor, imágenes íntimas sin consentimiento, pérdida de ingresos de creadores. Los veremos en este módulo y en el 16.`,
      clave: "La IA **generativa** aprende cómo son los datos y **crea contenido nuevo** parecido: texto, imágenes, voz, música y video. Tiene usos muy valiosos y riesgos serios.",
      ej: `**Clasificar sistemas.**
1. «La app me dice qué planta es por foto» → discriminativo.
2. «La app me crea un logo para mi tienda» → generativo.
3. «El banco detecta una transacción rara» → discriminativo.
4. «El celular lee en voz alta mis mensajes» → generativo (síntesis de voz).`,
      real: "Desde 2023 las grandes herramientas de diseño y oficina integraron funciones generativas: rellenar partes de una foto, crear presentaciones a partir de texto o generar imágenes para publicaciones.",
      aba: "Doña Mary genera con IA la imagen de su cartel de «Gran venta de tamales». Le ahorra pagar un diseño para algo sencillo; revisa que el texto de la imagen esté bien escrito.",
      mitos: ["«La IA generativa copia y pega imágenes existentes.» Genera imágenes nuevas, aunque a veces puede reproducir partes de lo que vio muchas veces.", "«Generativo» es sinónimo de chatbot.» Incluye imagen, audio, video y más."],
      act: ["Lista 5 cosas que podrías generar con IA para tu negocio o tu vida y 1 riesgo de cada una.", "Ejemplo: cartel de promoción (riesgo: errores en el texto), audio de anuncio (riesgo: usar la voz de alguien sin permiso), foto de producto (riesgo: que no se parezca al producto real y el cliente se sienta engañado)."],
      quiz: [
        { t: "om", p: "Un modelo generativo…", o: ["Crea contenido nuevo parecido a sus datos", "Solo clasifica", "Borra datos", "Solo cuenta"], c: 0, e: "Aprende la distribución de los datos." },
        { t: "om", p: "Un detector de spam es un modelo…", o: ["Discriminativo", "Generativo", "De video", "De voz"], c: 0, e: "Clasifica." },
        { t: "vf", p: "La IA generativa también se usa en ciencia, por ejemplo para diseñar proteínas.", c: true, e: "No es solo arte y texto." },
        { t: "om", p: "Leer en voz alta un mensaje con voz sintética es…", o: ["Generación de voz", "Clasificación de imágenes", "Agrupamiento", "Regresión"], c: 0, e: "Síntesis de voz." },
        { t: "om", p: "Un riesgo propio de la IA generativa es…", o: ["Crear deepfakes para engañar", "Calcular mal una suma", "Ser lenta", "Necesitar electricidad"], c: 0, e: "Contenido falso realista." }
      ],
      res: ["Los modelos discriminativos clasifican; los generativos crean.", "Se genera texto, imágenes, voz, música, video y más.", "Tiene usos valiosos en negocios, accesibilidad y ciencia.", "Sus riesgos: desinformación, estafas, derechos de autor.", "Revisar siempre lo generado antes de publicarlo."]
    },
    {
      id: "11-2", t: "Redes generativas adversarias (GAN)", d: "Falsificador contra detective.", min: 35, k: "gan generativa adversaria generador discriminador",
      preg: "¿Cómo aprende un falsificador a hacer billetes cada vez mejores?",
      obj: ["Describir el juego entre generador y discriminador.", "Conocer logros y problemas de las GAN."],
      txt: `En 2014, **Ian Goodfellow** y sus colegas propusieron las **redes generativas adversarias** (GAN). Son dos redes que compiten:

| Red | Papel | Analogía |
|---|---|---|
| **Generador** | Crea imágenes falsas a partir de ruido | Falsificador de billetes |
| **Discriminador** | Decide si una imagen es real o falsa | Detective del banco |

## El juego
1. El generador produce imágenes falsas.
2. El discriminador recibe imágenes reales y falsas e intenta distinguirlas.
3. El discriminador aprende de sus errores.
4. El generador aprende a **engañar** al discriminador.
5. Ambos mejoran; idealmente el generador termina produciendo imágenes indistinguibles de las reales.

## Logros
- Rostros fotorrealistas de personas inexistentes (StyleGAN, NVIDIA, 2018–2019); el sitio «This Person Does Not Exist» se hizo viral en 2019.
- Mejorar la resolución de fotos, cambiar estilos (de foto a pintura).

## Problemas
- **Inestables**: si una red gana demasiado rápido, la otra deja de aprender.
- **Colapso de modos**: el generador encuentra unas pocas imágenes que engañan y produce solo variaciones de ellas.
- Difíciles de guiar con texto.

Por eso, desde 2021–2022, los **modelos de difusión** las desplazaron en la generación de imágenes, aunque las GAN siguen usándose en tareas rápidas.`,
      clave: "Una **GAN** enfrenta a un **generador** (falsificador) y un **discriminador** (detective); al competir, el generador aprende a crear imágenes realistas. Fueron pioneras, pero son inestables y la **difusión** las desplazó.",
      ej: `**Rondas del juego.**
1. Ronda 1: el generador hace manchas; el discriminador acierta 100 % → el generador recibe mucha señal de error y cambia.
2. Ronda 1 000: el generador hace caras borrosas; el discriminador acierta 80 %.
3. Ronda 100 000: caras nítidas; el discriminador acierta cerca de 50 % (como lanzar una moneda).
4. Al 50 %, el detective ya no distingue: el falsificador «ganó».`,
      real: "StyleGAN generó rostros tan realistas que se usaron para crear perfiles falsos en redes sociales; investigadores aprendieron a detectarlos por detalles como fondos raros, aretes distintos en cada oreja o la posición idéntica de los ojos.",
      aba: "Si una página de proveedor muestra «empleados» con fotos perfectas pero fondos extraños y sin presencia en otras redes, podrían ser caras generadas. Es una señal para verificar antes de pagar.",
      mitos: ["«Las caras generadas son de personas reales.» Son personas que no existen.", "«Las GAN son lo que usan todos los generadores actuales.» Hoy dominan los modelos de difusión y los transformers."],
      act: ["Busca en internet «caras generadas por IA» y anota 3 detalles que delaten que no son fotos reales.", "Detalles típicos: fondos deformes, orejas o aretes asimétricos, dientes raros, cabello que se funde con el fondo, lentes mal formados. Los modelos nuevos fallan cada vez menos."],
      quiz: [
        { t: "om", p: "En una GAN, el discriminador…", o: ["Decide si una imagen es real o falsa", "Genera imágenes", "Etiqueta datos", "Comprime fotos"], c: 0, e: "Es el detective." },
        { t: "om", p: "¿Quién propuso las GAN en 2014?", o: ["Ian Goodfellow y colegas", "Alan Turing", "Fei-Fei Li", "John McCarthy"], c: 0, e: "Ian Goodfellow." },
        { t: "om", p: "El colapso de modos ocurre cuando el generador…", o: ["Produce solo unas pocas variaciones que engañan", "Se apaga", "Genera demasiada variedad", "Aprende a hablar"], c: 0, e: "Pierde diversidad." },
        { t: "vf", p: "Las GAN se volvieron la técnica dominante para generar imágenes a partir de texto desde 2022.", c: false, e: "Los modelos de difusión las desplazaron." },
        { t: "om", p: "Si el discriminador acierta el 50 % de las veces, significa que…", o: ["Ya no distingue lo real de lo falso", "Funciona perfecto", "El generador falló", "Hay un error de datos"], c: 0, e: "Equivale a adivinar." }
      ],
      res: ["Una GAN tiene generador y discriminador que compiten.", "El generador aprende a engañar; el discriminador a detectar.", "Lograron rostros fotorrealistas de personas inexistentes.", "Son inestables y sufren colapso de modos.", "Los modelos de difusión las desplazaron."]
    },
    {
      id: "11-3", t: "Modelos de difusión", d: "Añadir ruido y aprender a quitarlo.", min: 45, e: true, lab: "L22", k: "difusion ruido denoising pasos stable diffusion",
      preg: "¿Cómo se puede crear una imagen empezando por una pantalla llena de «nieve» de televisión?",
      obj: ["Describir los procesos de ida (añadir ruido) y vuelta (quitar ruido).", "Explicar qué aprende la red de difusión.", "Generar una figura desde ruido en el laboratorio."],
      txt: `Los **modelos de difusión** son la base de la mayoría de los generadores de imágenes desde 2022.

## Ida: destruir la imagen con ruido
Se toma una imagen real y se le agrega un poco de **ruido** aleatorio. Luego un poco más. Después de cientos de pasos, solo queda ruido puro, como la «nieve» de una televisión sin señal. Este proceso es fácil: no hay que aprender nada.

## Lo que se entrena
Una red neuronal aprende la tarea inversa: dada una imagen con ruido (y el paso en que está), **predecir qué ruido tiene** para poder quitarlo. Se entrena con millones de imágenes, cada una ensuciada a distintos niveles.

## Vuelta: crear desde ruido
1. Empieza con ruido puro al azar.
2. La red predice el ruido y se quita una parte.
3. Se repite muchas veces (de decenas a cientos de pasos).
4. Poco a poco aparecen formas, luego detalles, y al final una imagen **nueva**.

Cada punto de partida al azar produce una imagen distinta: por eso la misma instrucción da imágenes diferentes.

## Espacio latente
Trabajar con millones de píxeles es caro. **Stable Diffusion** (2022) hace la difusión en un **espacio latente** comprimido (una versión pequeña de la imagen) y luego la decodifica a tamaño completo. Así pudo correr en computadoras de casa y se publicó con pesos abiertos.

## Más allá de imágenes
La misma idea se usa para audio, video, moléculas y movimiento de robots.`,
      clave: "Un modelo de **difusión** aprende a **quitar ruido**. Para generar, parte de **ruido puro** y lo limpia paso a paso hasta que aparece una imagen nueva. Cada ruido inicial da una imagen distinta.",
      ej: `**Un paso de limpieza, con números.** Un píxel de la imagen limpia vale 1; con ruido vale 1,8.
1. La red predice que el ruido es +0,7.
2. Quita una parte del ruido estimado: 1,8 − 0,5 × 0,7 ≈ 1,45.
3. En el siguiente paso, con menos ruido, predice mejor: quita otro poco → 1,2.
4. Tras muchos pasos, el valor se acerca a 1 en ese píxel… y algo parecido ocurre en todos los píxeles a la vez.`,
      dentro: "En el laboratorio de abajo, mueve el control para ir hacia adelante (añadir ruido) y pulsa «Generar desde ruido» para ver el camino de vuelta. En el laboratorio el «modelo» ya conoce la figura; uno real aprendió de millones de imágenes.",
      real: "Los modelos de difusión publicados entre 2020 y 2022 (DDPM, DALL·E 2, Imagen, Stable Diffusion, Midjourney) hicieron que la generación de imágenes pasara de curiosidad a herramienta usada por millones de personas en menos de dos años.",
      aba: "Si a Doña Mary no le gusta la imagen generada de su promoción, puede pedir otra: el modelo parte de otro ruido aleatorio y produce una variante distinta con la misma instrucción.",
      mitos: ["«El generador busca una foto en internet y la modifica.» Parte de ruido aleatorio y lo transforma.", "«Siempre sale la misma imagen con la misma instrucción.» Cambia con el ruido inicial (la «semilla»)."],
      act: ["En el laboratorio L22, para cada figura, busca el paso de ruido a partir del cual ya no la reconoces. ¿Es el mismo para todas?", "Las figuras con formas grandes (casa, corazón) resisten más ruido que las de detalles finos (cara). En las imágenes reales, los detalles finos son lo último en aparecer al generar."],
      quiz: [
        { t: "om", p: "Un modelo de difusión aprende a…", o: ["Quitar ruido de una imagen", "Clasificar imágenes", "Comprimir texto", "Traducir audio"], c: 0, e: "Predice el ruido para eliminarlo." },
        { t: "om", p: "Para generar una imagen, el proceso empieza con…", o: ["Ruido puro aleatorio", "Una foto de internet", "Un dibujo a mano", "Un texto escrito en la imagen"], c: 0, e: "Y lo limpia paso a paso." },
        { t: "vf", p: "La misma instrucción puede producir imágenes distintas porque cambia el ruido inicial.", c: true, e: "La «semilla» aleatoria." },
        { t: "om", p: "Stable Diffusion trabaja en un espacio latente para…", o: ["Ahorrar cómputo usando una versión comprimida de la imagen", "Mejorar el audio", "Generar texto", "Borrar el ruido sin red"], c: 0, e: "Permitió correr en computadoras de casa." },
        { t: "om", p: "Añadir ruido a una imagen hasta destruirla es…", o: ["El proceso de ida, que no requiere aprendizaje", "Lo que aprende la red", "Un error", "La etapa final de generación"], c: 0, e: "Lo difícil es la vuelta." }
      ],
      res: ["La ida añade ruido hasta destruir la imagen.", "La red aprende a predecir y quitar el ruido.", "Generar = partir de ruido y limpiarlo en muchos pasos.", "Distinto ruido inicial = imagen distinta.", "Stable Diffusion usa un espacio latente comprimido."]
    },
    {
      id: "11-4", t: "De texto a imagen", d: "Cómo guía el texto a la imagen.", min: 40, e: true, k: "texto a imagen clip guia instruccion prompt imagen",
      preg: "¿Cómo «sabe» el generador que tiene que dibujar un gato con sombrero y no un perro?",
      obj: ["Explicar cómo el texto condiciona la generación.", "Describir el papel de modelos como CLIP.", "Escribir buenas instrucciones para imágenes."],
      txt: `## Unir texto e imagen
En 2021, OpenAI presentó **CLIP**, un modelo entrenado con cientos de millones de pares de imagen y descripción tomados de internet. Aprendió a poner el texto y la imagen en un **mismo espacio de embeddings**: la foto de un gato y la frase «una foto de un gato» quedan cerca.

## Guiar la limpieza del ruido
En un generador de texto a imagen, el texto se convierte en embeddings y se le da a la red de difusión **en cada paso**. La red no solo predice el ruido: predice el ruido **«sabiendo» lo que debe aparecer**. Un parámetro de **guía** controla cuánto se obedece al texto: poca guía = más libertad; mucha guía = más fiel pero a veces artificial.

## Lo que hacen bien y mal
- Muy bien: estilos, iluminación, composiciones comunes.
- Históricamente mal (mejorando rápido): **texto dentro de la imagen**, manos, contar objetos («exactamente 7 manzanas»), relaciones espaciales complejas.

## Buenas instrucciones para imágenes
1. **Sujeto**: qué aparece.
2. **Acción y entorno**: dónde y qué hace.
3. **Estilo**: foto, acuarela, ilustración plana…
4. **Composición y luz**: primer plano, luz cálida…
5. **Formato**: cuadrado para redes, horizontal para cartel.

Ejemplo: «Ilustración plana y colorida de una tiendita de abarrotes mexicana con frutas en la entrada, luz de mañana, formato cuadrado, sin texto».

## Ojo con
Usar nombres de artistas vivos para copiar su estilo, logos de marcas o personas reales: puede tener problemas legales y éticos (lección 16.5).`,
      clave: "El texto se convierte en embeddings que **guían** cada paso de limpieza del ruido. Modelos como **CLIP** unen texto e imagen en un mismo espacio. Describe sujeto, entorno, estilo, composición y formato.",
      ej: `**Mejorar una instrucción.**
1. Versión pobre: «tamales».
2. Mejor: «Foto de cerca de tamales recién hechos en una olla de barro, vapor, luz cálida de mañana, fondo de mercado desenfocado, formato cuadrado».
3. Para un cartel con texto, mejor generar la imagen **sin texto** y agregar «Hoy tamales $20» con una app de diseño: el texto generado aún puede salir con errores.`,
      real: "Desde 2024–2025 varios generadores de imágenes integrados en modelos multimodales mejoraron mucho la escritura de texto dentro de las imágenes, aunque en español con acentos y en textos largos todavía aparecen errores.",
      aba: "Doña Mary genera la imagen de fondo con IA y escribe los precios encima con una app de diseño. Así evita letreros con «Tmales» o precios inventados.",
      mitos: ["«El generador entiende exactamente cada palabra.» Interpreta embeddings; las relaciones complejas aún fallan.", "«Puedo usar cualquier estilo o personaje sin problema.» Hay temas de derechos y marcas."],
      act: ["Escribe dos versiones de una instrucción para una imagen de tu negocio: una de 2 palabras y otra con los 5 elementos. Si tienes acceso a un generador, prueba ambas.", "La versión detallada da resultados mucho más cercanos a lo que imaginas. Pide varias variantes y elige la mejor."],
      quiz: [
        { t: "om", p: "CLIP aprendió a…", o: ["Poner texto e imágenes en un mismo espacio de embeddings", "Generar música", "Traducir voz", "Contar tokens"], c: 0, e: "Con pares imagen-descripción." },
        { t: "om", p: "En un generador de texto a imagen, el texto…", o: ["Guía cada paso de limpieza del ruido", "Se pega como imagen", "Se ignora", "Se convierte en audio"], c: 0, e: "Condiciona la predicción del ruido." },
        { t: "vf", p: "Los generadores han tenido históricamente problemas para escribir texto correcto dentro de las imágenes.", c: true, e: "Mejoran, pero conviene revisar." },
        { t: "om", p: "¿Cuál es la mejor instrucción para una imagen?", o: ["«Tamales»", "«Foto de tamales en olla de barro, vapor, luz cálida, formato cuadrado»", "«Haz algo bonito»", "«Imagen»"], c: 1, e: "Incluye sujeto, entorno, luz y formato." },
        { t: "om", p: "Para un cartel con precios conviene…", o: ["Generar la imagen sin texto y agregar el texto después", "Pedir que la IA escriba todos los precios", "No usar imágenes", "Usar el logo de otra marca"], c: 0, e: "Evita errores en el texto." }
      ],
      res: ["CLIP une texto e imagen en un mismo espacio.", "El texto guía cada paso de la difusión.", "La «guía» controla cuánto se obedece al texto.", "Fallas típicas: texto en la imagen, manos, conteos.", "Buena instrucción: sujeto, entorno, estilo, composición, formato."]
    },
    {
      id: "11-5", t: "Voz sintética y música", d: "Clonación de voz y sus riesgos.", min: 35, k: "voz sintetica clonacion voz musica generada estafas",
      preg: "Con 10 segundos de tu voz en un video de redes sociales, ¿alguien podría hacerte «decir» cualquier cosa?",
      obj: ["Explicar cómo funciona la síntesis y clonación de voz.", "Reconocer usos legítimos de la voz y la música generadas.", "Aplicar medidas contra estafas con voz clonada."],
      txt: `## Síntesis de voz
Los sistemas modernos convierten texto en voz con redes que generan el audio (a menudo con transformers o difusión sobre representaciones del sonido). Suenan naturales, con pausas, emociones y acentos.

## Clonación de voz
Con **pocos segundos** de muestra, algunos sistemas imitan la voz de una persona. Usos legítimos:
- Personas que pierden la voz por enfermedad pueden «guardarla» y seguir usándola.
- Doblaje y traducción de videos manteniendo la voz original.
- Narración de libros y accesibilidad.

## El riesgo: estafas
Delincuentes clonan voces de audios públicos (redes sociales, mensajes) y llaman fingiendo ser un familiar en apuros, un jefe o un banco. Patrón típico: **urgencia + secreto + dinero**.

## Defensas prácticas
1. **Cuelga y llama tú** al número que ya conoces.
2. Acuerda con tu familia una **palabra clave** para emergencias.
3. Desconfía de cualquier pedido urgente de dinero, aunque la voz suene idéntica.
4. Los bancos no piden contraseñas ni códigos por teléfono.

## Música generada
Desde 2024 hay servicios que generan canciones completas (letra, voz e instrumentos) a partir de una descripción. Hay demandas de disqueras por el uso de música con derechos para entrenar, y debates sobre qué pasa con los músicos. Para usar música en tu negocio, revisa la licencia de la herramienta.`,
      clave: "La voz se puede **clonar con pocos segundos** de audio. Es útil para accesibilidad y doblaje, pero también para **estafas**. Defensa: **cuelga y verifica por otro canal** y usa una palabra clave familiar.",
      ej: `**Reconocer una estafa con voz clonada.** Llamada: «¡Mamá, choqué! Necesito que deposites $8 000 ya a esta cuenta y no le digas a nadie».
1. Urgencia: «ya». ✔
2. Secreto: «no le digas a nadie». ✔
3. Dinero a una cuenta desconocida. ✔
4. Respuesta segura: colgar, llamar al número de siempre del hijo o pedir la palabra clave. Si no la sabe, es estafa.`,
      real: "En 2023 la Comisión Federal de Comercio de Estados Unidos (FTC) emitió alertas sobre estafas familiares con voces clonadas por IA, y en 2024 la Comisión Federal de Comunicaciones de ese país declaró ilegales las llamadas automáticas con voces generadas por IA sin consentimiento.",
      aba: "Un «proveedor» llamó a Doña Mary con la voz de su repartidor de siempre pidiendo pago adelantado a otra cuenta. Ella colgó y llamó al número que tenía guardado: era una estafa.",
      mitos: ["«Si suena igual, es la persona.» Una voz idéntica ya no prueba identidad.", "«Solo las personas famosas pueden ser clonadas.» Bastan unos segundos de cualquier audio público."],
      act: ["Acuerda hoy una palabra clave con tu familia para emergencias y explícales el patrón urgencia + secreto + dinero.", "Elige una palabra fácil de recordar pero que no aparezca en redes (no el nombre de la mascota publicada). Practiquen: «si te llamo pidiendo dinero, pídeme la palabra»."],
      quiz: [
        { t: "om", p: "¿Cuánto audio puede bastar hoy para clonar una voz?", o: ["Pocos segundos", "Cien horas", "Un año", "No se puede"], c: 0, e: "Algunos sistemas usan muestras muy cortas." },
        { t: "om", p: "El patrón típico de una estafa con voz clonada es…", o: ["Urgencia, secreto y dinero", "Calma y paciencia", "Pedir que llames tú después", "Enviar un regalo"], c: 0, e: "Presión para que no verifiques." },
        { t: "om", p: "Ante una llamada sospechosa de un familiar pidiendo dinero, lo mejor es…", o: ["Colgar y llamar tú al número conocido", "Depositar rápido", "Dar tus datos bancarios", "Reenviar el audio"], c: 0, e: "Verificar por otro canal." },
        { t: "vf", p: "La clonación de voz tiene usos legítimos, como ayudar a personas que pierden la voz.", c: true, e: "También doblaje y accesibilidad." },
        { t: "om", p: "Para usar música generada en tu negocio conviene…", o: ["Revisar la licencia de la herramienta", "Usarla sin revisar nada", "Copiar canciones famosas", "No importa"], c: 0, e: "Hay temas de derechos." }
      ],
      res: ["La síntesis de voz suena natural.", "La clonación puede usar pocos segundos de audio.", "Usos legítimos: accesibilidad, doblaje, narración.", "Estafas: urgencia + secreto + dinero.", "Defensa: colgar, verificar por otro canal y palabra clave familiar."]
    },
    {
      id: "11-6", t: "Video", d: "Coherencia en el tiempo.", min: 35, k: "video generado coherencia temporal texto a video",
      preg: "Generar una imagen ya es difícil. ¿Qué tiene de más difícil generar un video?",
      obj: ["Explicar el reto de la coherencia temporal.", "Conocer el estado de los generadores de video a 2026.", "Identificar usos y riesgos."],
      txt: `Un video son muchas imágenes por segundo (24 a 60). Generarlo exige que **todas sean coherentes entre sí**.

## Retos
- **Coherencia temporal**: el mismo personaje debe verse igual de un cuadro al siguiente; los objetos no deben aparecer o desaparecer.
- **Física**: el agua cae hacia abajo, una pelota rebota, las sombras siguen a la luz.
- **Cómputo**: un video de 10 segundos a 24 cuadros son 240 imágenes relacionadas.

## Cómo se hace
Los generadores modernos usan difusión con transformers sobre «parches» de video en el espacio y el tiempo: la atención relaciona cada parte con lo que pasa antes y después. Así mantienen la coherencia mejor que generando cuadro por cuadro.

## Estado (a 2026)
Desde 2024 varios sistemas generan clips realistas de varios segundos a minutos, algunos con audio sincronizado. Aún aparecen errores: manos y dedos, objetos que se transforman, física imposible, texto ilegible. Verifica lo actual: este campo cambia cada mes.

## Usos
Publicidad, prototipos de cine, educación, animación de fotos, efectos especiales.

## Riesgos
Videos falsos de políticos o celebridades, pruebas falsas, extorsión, contenido íntimo sin consentimiento. Muchas plataformas exigen etiquetar el contenido generado, y algunos países legislan contra los deepfakes dañinos.`,
      clave: "Generar video exige **coherencia en el tiempo** y física creíble. Los modelos modernos lo logran con difusión y transformers sobre parches de espacio-tiempo, pero aún cometen errores. El riesgo de videos falsos es alto.",
      ej: `**Revisar un video sospechoso cuadro por cuadro.**
1. Pausa en varios momentos: ¿cambia la forma de un objeto o el número de dedos?
2. Mira el fondo: ¿hay letreros con texto sin sentido?
3. Observa la física: ¿el humo, el agua o el cabello se mueven de forma natural?
4. Busca la fuente original del video y si medios confiables lo publican.`,
      real: "En 2024, OpenAI presentó Sora y Google presentó Veo, generadores de video que impresionaron por su realismo; en 2025 aparecieron versiones con audio sincronizado. Al mismo tiempo, verificadores de datos reportaron un aumento de videos falsos virales.",
      aba: "Doña Mary puede animar la foto de su vitrina para una historia de Instagram. Lo que no debe hacer es mostrar productos que no tiene o precios que no existen: eso engaña al cliente.",
      mitos: ["«Un video es prueba de que algo ocurrió.» Ya no basta: hay que verificar la fuente.", "«Los videos generados siempre se notan.» Cada vez cuesta más distinguirlos."],
      act: ["Busca un video viral reciente y aplica los 4 pasos de revisión del ejemplo. ¿Encontraste la fuente original?", "Muchos videos virales llegan recortados y sin fuente. Si no encuentras quién lo grabó, cuándo y dónde, trátalo como no verificado, aunque parezca real."],
      quiz: [
        { t: "om", p: "La coherencia temporal en video significa…", o: ["Que los cuadros sean consistentes entre sí", "Que el video sea corto", "Que tenga música", "Que esté en alta resolución"], c: 0, e: "Personajes y objetos estables." },
        { t: "om", p: "Una señal de video generado puede ser…", o: ["Objetos que cambian de forma entre cuadros", "Buena iluminación", "Un video largo", "Tener sonido"], c: 0, e: "Fallas de coherencia." },
        { t: "vf", p: "Un video realista prueba por sí solo que algo ocurrió.", c: false, e: "Hay que verificar la fuente." },
        { t: "om", p: "Los generadores modernos relacionan lo que pasa antes y después usando…", o: ["Atención sobre parches de espacio y tiempo", "Árboles de decisión", "Reglas escritas", "k-medias"], c: 0, e: "Transformers con difusión." },
        { t: "om", p: "Un uso legítimo de video generado en un negocio es…", o: ["Animar la foto de la vitrina", "Mostrar productos que no tienes", "Inventar testimonios", "Imitar a un famoso"], c: 0, e: "Sin engañar al cliente." }
      ],
      res: ["Generar video requiere coherencia temporal y física creíble.", "Se usan difusión y transformers sobre parches de espacio-tiempo.", "A 2026 hay clips realistas, pero con errores.", "Usos: publicidad, educación, animación.", "Riesgo alto de videos falsos: verificar la fuente."]
    },
    {
      id: "11-7", t: "Modelos multimodales", d: "Ver, oír y leer a la vez.", min: 35, k: "multimodal vision lenguaje audio imagen modelo",
      preg: "¿Puede un chatbot «ver» la foto de tu factura y decirte cuánto debes?",
      obj: ["Definir modelo multimodal.", "Explicar cómo se combinan imágenes y texto.", "Usar la multimodalidad en tareas prácticas con cuidado."],
      txt: `Un **modelo multimodal** procesa y, a veces, genera varios tipos de datos: **texto, imágenes, audio y video**.

## Cómo funciona (simplificado)
1. Cada tipo de dato se convierte en **tokens**: el texto en tokens de texto, la imagen se corta en **parches** (pequeños cuadros) y cada parche se vuelve un vector, el audio en fragmentos.
2. Todos esos tokens entran al mismo transformer.
3. La atención relaciona palabras con partes de la imagen o del audio.

## Qué permite
- Describir fotos y leer documentos escaneados.
- Responder preguntas sobre gráficas, tablas y capturas de pantalla.
- Conversación por voz en tiempo real.
- Generar imágenes o audio desde la misma conversación.
- Ayudar a personas ciegas o con baja visión a describir su entorno.

## Límites
- Pueden **leer mal números** en fotos borrosas o con letra a mano.
- A veces «ven» lo que esperan ver (alucinación visual).
- Contar objetos pequeños y medir distancias sigue siendo difícil.

## Privacidad
Una foto de tu escritorio puede contener datos que no notaste: estados de cuenta, contraseñas pegadas, rostros. Revisa antes de enviarla.`,
      clave: "Un modelo **multimodal** convierte texto, imágenes y audio en tokens que procesa juntos. Lee facturas, describe fotos y conversa por voz, pero puede leer mal números: **verifica**.",
      ej: `**Extraer datos de una factura con foto.**
1. Doña Mary toma una foto clara de la factura del proveedor.
2. Pide: «Extrae en tabla: producto, cantidad, precio unitario y total. Si algún número no se lee bien, márcalo con ?».
3. El modelo devuelve la tabla.
4. Ella **suma** los totales en la hoja de cálculo y compara con el total impreso: si no coincide, hay un error de lectura.`,
      real: "Aplicaciones de asistencia visual como Be My Eyes integraron en 2023 un modelo multimodal para describir el entorno a personas ciegas, con buena recepción y con la recomendación de no usarlo para tareas críticas como cruzar la calle.",
      aba: "La regla de Doña Mary: la IA puede pasar la factura a tabla, pero ella siempre cuadra el total. Un 1 leído como 7 puede costarle dinero.",
      mitos: ["«Si el modelo ve la imagen, la lee perfecto.» Puede equivocarse en números y detalles.", "«Una foto no tiene datos sensibles.» Puede mostrar documentos, pantallas o rostros sin que lo notes."],
      act: ["Toma una foto de un ticket de compra y pide a un chatbot multimodal que lo pase a tabla. Verifica cada número contra el ticket.", "Anota cuántos errores hubo. Con fotos nítidas suele acertar casi todo; con tickets arrugados o térmicos desgastados, los errores aumentan."],
      quiz: [
        { t: "om", p: "Un modelo multimodal…", o: ["Procesa varios tipos de datos como texto, imagen y audio", "Solo procesa texto", "Solo procesa video", "No usa tokens"], c: 0, e: "Combina modalidades." },
        { t: "om", p: "Para procesar una imagen, el modelo la corta en…", o: ["Parches convertidos en vectores", "Palabras", "Letras", "Sonidos"], c: 0, e: "Como tokens de imagen." },
        { t: "vf", p: "Un modelo multimodal nunca se equivoca al leer números en una foto.", c: false, e: "Puede leer mal, sobre todo si está borrosa." },
        { t: "om", p: "Antes de enviar una foto a un chatbot conviene…", o: ["Revisar que no muestre datos sensibles", "Hacerla más oscura", "No revisar nada", "Enviar diez fotos iguales"], c: 0, e: "Privacidad." },
        { t: "om", p: "Una forma de detectar errores al extraer una factura es…", o: ["Sumar los totales y compararlos con el total impreso", "Confiar en el modelo", "Pedirle que diga que está bien", "Ignorar los totales"], c: 0, e: "Verificación cruzada." }
      ],
      res: ["Los modelos multimodales combinan texto, imagen, audio y video.", "Las imágenes se cortan en parches que se vuelven tokens.", "Permiten leer documentos, describir fotos y conversar por voz.", "Pueden leer mal números o «ver» lo que esperan.", "Revisa privacidad y verifica cifras."]
    },
    {
      id: "11-8", t: "Deepfakes: cómo detectarlos", d: "Señales, verificación y marcas de agua.", min: 40, e: true, lab: "L23", k: "deepfake detectar verificar marca de agua c2pa procedencia desinformacion",
      preg: "Te llega por WhatsApp un video de un político diciendo algo escandaloso. ¿Cómo sabes si es real?",
      obj: ["Reconocer señales de contenido generado o manipulado.", "Aplicar un método de verificación.", "Conocer las marcas de agua y los estándares de procedencia."],
      txt: `Un **deepfake** es contenido (video, audio o imagen) generado o manipulado con IA para hacer parecer que alguien dijo o hizo algo que no ocurrió.

## Señales técnicas (cada vez menos confiables)
- **Imagen**: manos con dedos de más, texto ilegible, aretes o lentes asimétricos, fondos deformes.
- **Video**: labios que no coinciden con la voz, parpadeo raro, bordes del rostro borrosos, cambios de iluminación.
- **Audio**: entonación plana, respiración ausente, ruidos de fondo que cortan de golpe.

Los modelos mejoran y estas señales desaparecen. Por eso lo más importante es el **método**.

## Método de verificación (útil siempre)
1. **Pausa**: si te provoca enojo o miedo inmediato, desconfía.
2. **Fuente**: ¿quién lo publicó primero? ¿Es una cuenta oficial?
3. **Búsqueda inversa**: busca la imagen o fotogramas en un buscador de imágenes.
4. **Contraste**: ¿lo reportan medios confiables o verificadores de datos?
5. **Contexto**: fecha, lugar, clima, ropa… ¿coinciden?
6. **No compartas** lo que no verificaste.

## Marcas de agua y procedencia
- **Marcas de agua invisibles** (por ejemplo, SynthID de Google) incrustan una señal en el contenido generado que un detector puede leer.
- **Credenciales de contenido** (estándar **C2PA**): metadatos firmados que registran con qué cámara o herramienta se creó una imagen y qué ediciones tuvo.
- Límites: no todas las herramientas las usan, y las capturas de pantalla o recompresiones pueden borrarlas.

## Detectores automáticos
Existen, pero **fallan**: dan falsos positivos y falsos negativos. No los uses como única prueba.`,
      clave: "Un **deepfake** imita a alguien con IA. Las señales visuales ayudan, pero lo más confiable es el **método**: pausa, fuente, búsqueda inversa, contraste y contexto. Las **marcas de agua** y **C2PA** ayudan, sin ser infalibles.",
      ej: `**Verificar un audio viral.** «Audio del gobernador anunciando que mañana no habrá clases».
1. Pausa: genera urgencia, pero no enojo; aun así, verificar.
2. Fuente: llegó por un grupo de WhatsApp, sin autor.
3. Cuentas oficiales: el gobierno estatal no publicó nada.
4. Medios: ningún medio confiable lo reporta.
5. Conclusión: no verificado; no compartir y esperar comunicado oficial.`,
      dentro: "En el laboratorio de abajo practica con 8 casos: algunos son generados, otros reales y otros imposibles de saber sin verificar.",
      real: "En enero de 2024, votantes de New Hampshire (Estados Unidos) recibieron llamadas automáticas con una voz clonada del presidente Biden pidiendo no votar en las primarias. El responsable fue multado por la autoridad de comunicaciones y enfrentó cargos.",
      aba: "En el grupo de vecinos circuló un audio de «la gerente del banco» anunciando un cierre de cuentas. Doña Mary no lo reenvió: llamó a la sucursal y le confirmaron que era falso.",
      mitos: ["«Siempre se nota cuando es falso.» Cada vez es más difícil a simple vista.", "«Un detector de IA me dirá con certeza si es falso.» Los detectores se equivocan."],
      act: ["Resuelve los 8 casos del laboratorio L23. Después elige un contenido viral real de esta semana y aplica los 6 pasos del método.", "Lo valioso no es adivinar, sino el hábito: buscar la fuente y no compartir lo no verificado. Si no puedes verificar, la respuesta honesta es «no sé si es real»."],
      quiz: [
        { t: "om", p: "Un deepfake es…", o: ["Contenido generado o manipulado con IA que imita a alguien", "Un video profundo del mar", "Un tipo de chip", "Un antivirus"], c: 0, e: "Hace parecer real algo falso." },
        { t: "om", p: "El paso más confiable para verificar es…", o: ["Buscar la fuente original y contrastar con medios confiables", "Fiarse del número de reenvíos", "Ver si tiene buena calidad", "Preguntar en el grupo"], c: 0, e: "El método vale más que las señales visuales." },
        { t: "om", p: "C2PA es…", o: ["Un estándar de credenciales de procedencia del contenido", "Un modelo de lenguaje", "Una red social", "Un virus"], c: 0, e: "Registra origen y ediciones." },
        { t: "vf", p: "Los detectores automáticos de IA son infalibles.", c: false, e: "Tienen falsos positivos y negativos." },
        { t: "om", p: "Si un contenido te provoca enojo o miedo inmediato, conviene…", o: ["Hacer una pausa y verificar antes de compartir", "Compartirlo rápido", "Responder con insultos", "Ignorar cualquier verificación"], c: 0, e: "La emoción es lo que buscan los desinformadores." }
      ],
      res: ["Un deepfake imita a una persona con IA.", "Señales visuales y de audio ayudan, pero desaparecen con modelos mejores.", "Método: pausa, fuente, búsqueda inversa, contraste, contexto, no compartir.", "Marcas de agua y C2PA ayudan, pero se pueden perder.", "Los detectores automáticos no son prueba suficiente."]
    }
  ]
});
