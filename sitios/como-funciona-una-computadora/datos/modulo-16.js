// M16. Mantenimiento, limpieza y solución de problemas
registrarModulo({
  id: "m16", n: 16, nivel: 5, titulo: "Mantenimiento, limpieza y solución de problemas", quizMin: 30, quizN: 20,
  objetivo: "Mantener una computadora en buen estado con limpieza y cuidado del software, y diagnosticar las fallas más comunes con un método ordenado.",
  clave: "mantenimiento limpieza polvo pasta termica software actualizaciones espacio inicio diagnostico no enciende no da imagen pitidos lenta se congela se reinicia pantalla azul modo seguro recuperacion internet sonido impresora mejorar pc vieja reciclaje",
  aviso: "Antes de abrir un equipo para limpiarlo o revisarlo, repasa la lección [0.3 Seguridad antes de abrir una computadora](#/leccion/0-3): apagar, desenchufar y descargarse de estática.",
  actividades: ["Usar el [asistente de diagnóstico](#/simulacion/S16) para recorrer al menos tres problemas distintos hasta su solución.", "Crear una bitácora de mantenimiento de tu computadora: fecha, qué hiciste y qué notaste.", "Resolver los 10 casos de fallas de las lecciones 16.6 a 16.9 explicando cada paso del método."],
  ejemplos: ["Una laptop que se apagaba sola al ver videos tenía los ventiladores tapados de polvo: después de limpiarlos, la temperatura bajó 20 °C y dejó de apagarse.", "Una PC de 8 años con disco duro tardaba 3 minutos en encender; con un SSD y 8 GB más de RAM arranca en 20 segundos y sirve para estudiar varios años más."],
  sims: ["S16"], calcs: [], gen: [],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min) basado en casos y en el método de diagnóstico. Se aprueba con el 70 %.",
  extra: [
    { t: "ord", p: "Ordena el método de 6 pasos para resolver problemas.", o: ["Observar y anotar los síntomas", "Reproducir el problema", "Formular una hipótesis", "Probar una cosa a la vez", "Aplicar la solución", "Documentar lo que funcionó"], e: "Así evitas cambiar cosas al azar.", lec: "16-5" },
    { t: "om", p: "La PC enciende pero suena una serie de pitidos y no da imagen. ¿Qué es lo primero que sospechas?", o: ["La RAM mal insertada", "El fondo de pantalla", "El antivirus", "La contraseña"], c: 0, e: "Los pitidos indican fallas en el POST, muy a menudo de memoria.", lec: "16-6" },
    { t: "vf", p: "Para limpiar los ventiladores con aire comprimido conviene sujetarlos para que no giren.", c: true, e: "Si giran muy rápido pueden dañarse o generar corriente.", lec: "16-2" }
  ],
  lecciones: [
    {
      id: "16-1", t: "Mantenimiento preventivo", d: "Calendario mensual, semestral y anual.", min: 30,
      preg: "¿Es mejor esperar a que la computadora falle o cuidarla antes?",
      obj: ["Explicar la diferencia entre mantenimiento preventivo y correctivo.", "Crear un calendario de mantenimiento.", "Llevar una bitácora."],
      txt: `Como un auto, una computadora dura más y falla menos si se cuida **antes** de que haya problemas.

## Preventivo y correctivo
- **Preventivo:** tareas periódicas para **evitar** fallas: limpiar, actualizar, revisar, respaldar.
- **Correctivo:** reparar **después** de que algo falla.

El preventivo es más barato, más rápido y evita perder datos o quedarte sin equipo en el peor momento.

## Calendario sugerido
| Frecuencia | Tarea |
|---|---|
| **Semanal** | Respaldo automático (lección 14.7); reiniciar al menos una vez |
| **Mensual** | Instalar actualizaciones pendientes; vaciar Descargas y papelera; revisar espacio libre; limpiar pantalla y teclado |
| **Cada 3 meses** | Probar la restauración de un respaldo; revisar programas de inicio y extensiones del navegador; revisar el estado [[SMART]] de los discos |
| **Cada 6 meses** | Limpiar el polvo de rejillas, filtros y ventiladores (más seguido si hay mascotas o mucho polvo) |
| **Cada 2 a 4 años** | Cambiar la [[pasta térmica]] si las temperaturas subieron; revisar la batería de la laptop; cambiar la batería del no-break |
| **Anual** | Revisión general: ¿sigue sirviendo para lo que necesitas? ¿conviene alguna mejora? Desinstalar programas sin uso |

## La bitácora
Anota en una libreta o archivo:
- Fecha.
- Qué hiciste (limpieza, actualización, cambio de pieza).
- Qué notaste (temperaturas, ruidos, lentitud).

Con la bitácora detectas **tendencias** («desde marzo la temperatura subió 10 °C») y, si un día algo falla, sabes qué cambió.

## El entorno también cuenta
- Coloca la PC donde **circule el aire**, no pegada a la pared ni dentro de un mueble cerrado.
- Lejos del **sol directo**, de la humedad y del polvo del piso (mejor sobre un mueble que en el suelo).
- Usa **regulador o no-break** (lección 9.7).
- No comas ni bebas sobre el teclado.
- Apaga o suspende cuando no la uses por mucho tiempo.

?> Pon recordatorios en tu calendario del celular para las tareas mensuales y semestrales: así no dependes de acordarte.`,
      fig: "diagnostico", figTxt: "Prevenir es más fácil que reparar.",
      vida: "En las escuelas y oficinas, un técnico suele limpiar y actualizar los equipos en vacaciones: es mantenimiento preventivo. En casa, tú puedes hacer lo mismo con un calendario sencillo.",
      ej: { enun: "Arma el plan de mantenimiento de una laptop de estudiante con un gato en casa.", pasos: ["Semanal: respaldo automático en la nube y en un disco externo.", "Mensual: actualizaciones, limpiar Descargas y revisar espacio.", "Cada 3 meses (por el gato): limpiar rejillas con aire comprimido.", "Anual: revisar la batería y desinstalar programas sin uso."], res: "Un plan sencillo adaptado al polvo y pelo de la mascota." },
      act: "Crea tu bitácora de mantenimiento y anota hoy: fecha, espacio libre en el disco, temperatura del procesador en reposo y si hay actualizaciones pendientes. Programa recordatorios mensuales.",
      err: ["Esperar a que falle para hacer algo.", "Poner la PC en el piso junto a una ventana con polvo.", "No anotar nada y no saber qué cambió cuando aparece una falla."],
      quiz: [
        { t: "om", p: "¿Qué es el mantenimiento preventivo?", o: ["Tareas periódicas para evitar fallas", "Reparar después de una falla", "Comprar una PC nueva cada año", "No hacer nada"], c: 0, e: "Es más barato que el correctivo." },
        { t: "om", p: "¿Cada cuánto conviene limpiar el polvo de una PC?", o: ["Cada 6 meses, más seguido con mascotas o mucho polvo", "Nunca", "Cada 10 años", "Cada hora"], c: 0, e: "Ajusta según tu entorno." },
        { t: "om", p: "¿Para qué sirve una bitácora de mantenimiento?", o: ["Detectar tendencias y saber qué cambió", "Para decorar", "Para acelerar internet", "Para borrar virus"], c: 0, e: "Fecha, qué hiciste y qué notaste." },
        { t: "vf", p: "Poner la PC dentro de un mueble cerrado ayuda a mantenerla fresca.", c: false, e: "Necesita que circule el aire." },
        { t: "om", p: "¿Qué tarea se recomienda semanalmente?", o: ["El respaldo automático", "Cambiar la pasta térmica", "Formatear", "Abrir la fuente"], c: 0, e: "Los respaldos deben ser frecuentes." }
      ],
      res: ["El mantenimiento preventivo evita fallas y pérdidas de datos.", "Sigue un calendario semanal, mensual, semestral y anual.", "Lleva una bitácora para detectar tendencias.", "Cuida el entorno: aire, sol, humedad, polvo y energía.", "Pon recordatorios para no olvidar las tareas."]
    },
    {
      id: "16-2", t: "Limpieza física", d: "Polvo, ventiladores, teclado y pantalla; qué productos no usar.", min: 40,
      preg: "Abriste tu PC después de dos años y está llena de polvo gris. ¿Cómo la limpias sin dañarla?",
      obj: ["Limpiar el interior de una PC de forma segura.", "Limpiar teclado, mouse y pantalla correctamente.", "Reconocer qué productos no usar."],
      txt: `El **polvo** es el enemigo número uno: tapa cada [[disipador]], [[ventilador]] y filtro; el aire no circula, las piezas se calientan, frenan (throttling) o se apagan (lección 9.5).

## Materiales
- **Aire comprimido** en lata o un soplador eléctrico para electrónica.
- **Brocha** de cerdas suaves o pincel limpio.
- **Paños de microfibra**.
- **Alcohol isopropílico** (de 70 % o más; ideal 90 % o más) e hisopos.
- Una **aspiradora** solo para el polvo de fuera y de los filtros, **nunca** dentro sobre las piezas (genera estática).

## Limpiar el interior de una PC de escritorio
1. **Apaga, desenchufa** y presiona el botón de encendido unos segundos. Descárgate de estática (lección 0.3).
2. Lleva la PC a un lugar **ventilado** (mejor al aire libre): el polvo saldrá volando.
3. Quita los paneles laterales y los **filtros** de polvo (lávalos con agua si son de malla y déjalos secar por completo).
4. **Sujeta cada ventilador** con un dedo o un palito para que no gire y sopla en ráfagas cortas desde distintos ángulos. Si giran muy rápido pueden dañarse.
5. Sopla las aletas del **disipador** del procesador y de la **tarjeta gráfica**.
6. Sopla la rejilla de la **fuente** desde fuera, sin abrirla.
7. Usa la brocha para el polvo pegado.
8. Mantén la lata **vertical**: inclinada puede soltar líquido muy frío.

## Laptops
Sopla las **rejillas de entrada y salida** en ráfagas cortas con la laptop apagada. Para una limpieza profunda hay que abrir la tapa inferior; si no tienes experiencia, llévala a un técnico.

## Teclado y mouse
- **Teclado:** desconéctalo (o apaga la laptop), voltéalo y sacúdelo suavemente; sopla entre las teclas; limpia la superficie con un paño apenas humedecido con alcohol isopropílico.
- **Mouse:** limpia la ventanita del sensor con un hisopo seco y la superficie con un paño.

## Pantalla
- Apágala para ver mejor el polvo.
- Usa un paño de **microfibra seco**; si hace falta, apenas humedecido con agua destilada.
- **Nunca** rocíes líquido directamente sobre la pantalla.

## Lo que no se usa
!> Nada de limpiavidrios con amoniaco, cloro, acetona, solventes ni toallas de papel en la pantalla (rayan o dañan el recubrimiento). Nada de agua dentro de la computadora. Nunca abras la fuente de poder.`,
      fig: "aire", figTxt: "El polvo tapa el camino del aire; limpiarlo devuelve la ventilación.",
      vida: "Si tu laptop suena como turbina incluso navegando, probablemente sus ventiladores trabajan de más por el polvo acumulado en las rejillas. Una limpieza puede devolverle el silencio.",
      ej: { enun: "Tu PC de escritorio se calienta y hace mucho ruido. Abres y ves polvo en todo. ¿Cómo procedes?", pasos: ["Apaga, desenchufa, presiona el botón de encendido y descárgate de estática.", "Llévala al patio o a un lugar ventilado.", "Quita y lava los filtros; deja que sequen.", "Sujeta cada ventilador y sopla en ráfagas; sopla disipadores y la rejilla de la fuente.", "Vuelve a armar y mide la temperatura."], res: "Temperaturas más bajas y menos ruido." },
      act: "Limpia tu teclado, tu mouse y tu pantalla con los métodos correctos. Si tienes PC de escritorio y permiso, revisa sus filtros y ventiladores (apagada y desenchufada).", seg: "amarillo",
      err: ["Usar la aspiradora dentro de la PC.", "Dejar que los ventiladores giren libremente con el aire comprimido.", "Limpiar la pantalla con limpiavidrios o toallas de papel."],
      quiz: [
        { t: "om", p: "¿Por qué hay que sujetar los ventiladores al soplarlos?", o: ["Para que no giren demasiado rápido y se dañen", "Para que no se ensucien", "Para encenderlos", "No hace falta"], c: 0, e: "Ráfagas cortas y ventilador sujeto." },
        { t: "om", p: "¿Con qué se limpia la pantalla?", o: ["Paño de microfibra seco o apenas húmedo", "Limpiavidrios con amoniaco", "Toalla de papel y cloro", "Acetona"], c: 0, e: "Nunca rocíes líquido directo." },
        { t: "om", p: "¿Por qué no usar aspiradora dentro de la PC?", o: ["Genera electricidad estática", "Porque es muy silenciosa", "Porque limpia demasiado bien", "Porque gasta poca luz"], c: 0, e: "Úsala solo para filtros y exterior." },
        { t: "vf", p: "La lata de aire comprimido debe usarse en posición vertical.", c: true, e: "Inclinada puede soltar líquido frío." },
        { t: "om", p: "¿Qué parte nunca se abre al limpiar?", o: ["La fuente de poder", "El panel lateral", "El filtro de polvo", "La tapa de la laptop por un técnico"], c: 0, e: "Se sopla desde fuera." }
      ],
      res: ["El polvo provoca calor, ruido y apagones.", "Usa aire comprimido, brocha, microfibra y alcohol isopropílico.", "Sujeta los ventiladores y sopla en ráfagas, en un lugar ventilado.", "Limpia teclado, mouse y pantalla sin líquidos agresivos.", "Nunca agua dentro, ni aspiradora sobre las piezas, ni abrir la fuente."]
    },
    {
      id: "16-3", t: "Cambiar la pasta térmica", d: "Cuándo, cómo y cuánta.", min: 35,
      preg: "Tu PC tiene 5 años, ya la limpiaste y sigue calentándose. ¿Qué más puede ser?",
      obj: ["Reconocer cuándo cambiar la pasta térmica.", "Cambiarla paso a paso con seguridad.", "Comprobar el resultado."],
      txt: `La **[[pasta térmica]]** llena los huecos microscópicos entre el procesador y el disipador (lección 9.6). Con los años y el calor se **seca** y se agrieta, y transmite peor el calor.

## Cuándo cambiarla
- Han pasado **varios años** (de 3 a 5 en uso normal).
- La temperatura sigue **alta** aunque el equipo esté limpio y los ventiladores funcionen.
- Retiraste el disipador por cualquier motivo: **siempre** se pone pasta nueva.

En laptops, el procedimiento requiere desarmar más piezas; si no tienes experiencia, es mejor un técnico.

## Materiales
- Pasta térmica nueva (no hace falta la más cara).
- Alcohol isopropílico (90 % o más) y paños sin pelusa o filtros de café.
- Destornillador.

## Paso a paso (PC de escritorio)
1. **Apaga, desenchufa** y descárgate de estática.
2. Desconecta el cable del ventilador del disipador (CPU_FAN).
3. Afloja los tornillos del disipador **en cruz**, poco a poco.
4. **Gira levemente** el disipador hacia los lados antes de levantarlo: la pasta vieja puede estar pegada. (En procesadores antiguos con pines, tirar recto podría arrancar el procesador del zócalo.) Unos minutos de uso antes, con el procesador tibio, facilitan el despegue.
5. **Limpia** la pasta vieja del procesador y de la base del disipador con alcohol y el paño, hasta que queden brillantes. Evita que el alcohol escurra al zócalo.
6. Aplica una gota de pasta nueva del tamaño de un **chícharo** en el centro del procesador.
7. Coloca el disipador recto y atornilla **en cruz**.
8. Vuelve a conectar el ventilador a CPU_FAN.

## Comprobar
Enciende y mide la temperatura en reposo y con carga (lección 9.5). Debería bajar respecto a antes. Si no:
- Revisa que el disipador esté bien apretado y parejo.
- Revisa que el ventilador gire.
- Revisa el flujo de aire del gabinete.

## Errores comunes
| Error | Consecuencia |
|---|---|
| Demasiada pasta | Se desborda y ensucia; no mejora nada |
| Muy poca | Quedan huecos: más calor |
| No limpiar la vieja | Grumos y mal contacto |
| Apretar de un solo lado | Contacto desparejo |

?> Las tarjetas gráficas también tienen pasta y almohadillas térmicas, pero abrirlas puede anular la garantía: hazlo solo si sabes lo que haces.`,
      fig: "aire", figTxt: "La pasta nueva mejora el paso del calor del chip al disipador.",
      vida: "En computadoras de varios años, cambiar la pasta seca puede bajar la temperatura del procesador entre 5 y 20 °C, devolviéndole velocidad porque deja de frenar por calor.",
      ej: { enun: "Antes del cambio, el procesador llegaba a 95 °C con carga. Después del cambio llega a 78 °C. ¿Qué concluyes?", pasos: ["La diferencia es de 95 − 78 = 17 °C.", "Ahora está en un rango normal con carga.", "Ya no debería frenar por temperatura (throttling)."], res: "La pasta seca era la causa; el cambio funcionó." },
      act: "Revisa en tu bitácora cuántos años tiene tu computadora y anota su temperatura en reposo y con carga. Decide si convendría cambiar la pasta en el próximo mantenimiento.", seg: "amarillo",
      err: ["Levantar el disipador de golpe sin girarlo.", "Poner pasta sin limpiar la vieja.", "Abrir una laptop sin experiencia ni manual."],
      quiz: [
        { t: "om", p: "¿Cuándo conviene cambiar la pasta térmica?", o: ["Tras varios años o si se retiró el disipador", "Cada semana", "Nunca", "Cada vez que enciendes"], c: 0, e: "Y si la temperatura sigue alta tras limpiar." },
        { t: "om", p: "¿Con qué se limpia la pasta vieja?", o: ["Alcohol isopropílico y paño sin pelusa", "Agua y jabón", "Limpiavidrios", "Lija"], c: 0, e: "Hasta que quede brillante." },
        { t: "om", p: "¿Por qué girar levemente el disipador antes de levantarlo?", o: ["Porque la pasta vieja puede estar pegada", "Para que suene", "Para enfriarlo", "No hace falta"], c: 0, e: "Evita arrancar el procesador." },
        { t: "vf", p: "Más pasta térmica siempre enfría mejor.", c: false, e: "Basta una gota; de más se desborda." },
        { t: "om", p: "¿Cómo compruebas que el cambio funcionó?", o: ["Midiendo la temperatura en reposo y con carga", "Mirando el color de la pasta", "Por el ruido del teclado", "No se puede"], c: 0, e: "Debe bajar respecto a antes." }
      ],
      res: ["La pasta térmica se seca con los años.", "Cámbiala si la temperatura sigue alta tras limpiar o si retiras el disipador.", "Limpia la vieja con alcohol isopropílico.", "Aplica una gota del tamaño de un chícharo y atornilla en cruz.", "Comprueba la temperatura después."]
    },
    {
      id: "16-4", t: "Mantenimiento del software", d: "Actualizaciones, espacio libre y programas de inicio.", min: 35,
      preg: "Tu PC nueva arrancaba en 15 segundos; un año después tarda un minuto. Las piezas son las mismas. ¿Qué cambió?",
      obj: ["Mantener el sistema actualizado y con espacio libre.", "Controlar los programas de inicio.", "Revisar el estado general del sistema."],
      txt: `Con el uso, el software acumula **programas que arrancan solos**, archivos temporales, extensiones y actualizaciones pendientes. Por eso una computadora puede volverse lenta sin que falle ninguna pieza.

## 1. Actualizaciones
Mantén al día el sistema, el navegador, los [[controlador|controladores]] principales y las aplicaciones (lección 14.3). Además de seguridad, muchas mejoran el rendimiento.

## 2. Espacio libre
Un disco casi lleno vuelve lento el sistema (sobre todo los SSD) y puede impedir actualizaciones. Deja al menos un **15 % libre**.
- Configuración → Sistema → Almacenamiento: muestra qué ocupa espacio.
- **Archivos temporales** y papelera: se pueden borrar sin problema.
- **Sensor de almacenamiento:** limpia automáticamente.
- Mueve fotos y videos a un disco externo o a la nube.
- Desinstala programas y juegos que ya no usas.

## 3. Programas de inicio
Muchos programas se configuran para arrancar al encender: chats, nubes, actualizadores, utilidades del fabricante. Cada uno alarga el arranque y usa RAM.
- Administrador de tareas → **Aplicaciones de arranque**: desactiva lo que no necesitas al inicio (no borra nada; solo deja de abrirse solo).
- Deja activos el antivirus y lo que de verdad usas de inmediato.

## 4. Extensiones del navegador
Revisa las extensiones y elimina las que no reconozcas o no uses: consumen memoria y algunas espían.

## 5. Revisión de seguridad
- Un análisis completo con el antivirus de vez en cuando.
- Revisa que el firewall esté activo.
- Revisa los permisos de las apps (lección 14.9).

## 6. Reiniciar de vez en cuando
Muchas personas solo suspenden la computadora durante semanas. **Reiniciar** libera la memoria, termina procesos atorados y aplica actualizaciones. Hazlo al menos una vez por semana.

## Lo que NO hace falta
- **Limpiadores de registro** y programas que prometen «acelerar tu PC un 300 %»: en el mejor caso no hacen nada; en el peor, rompen el sistema o traen publicidad.
- **Desfragmentar un SSD:** el sistema ya lo optimiza solo.
- **«Liberar RAM»** con programas (lección 5.7).

?> Si después de todo el sistema sigue lento y lleno de problemas, «Restablecer este equipo» (lección 16.8) lo deja como nuevo sin necesidad de reinstalar a mano.`,
      fig: "so", figTxt: "El mantenimiento del software mantiene ágil al sistema operativo.",
      vida: "Muchas laptops vienen de fábrica con programas de prueba y utilidades que arrancan solas. Desactivarlas o desinstalarlas el primer día mejora el arranque y libera memoria.",
      ej: { enun: "Tu PC tarda un minuto en estar lista al encender. ¿Qué revisas primero?", pasos: ["Abre el Administrador de tareas → Aplicaciones de arranque.", "Ordena por «impacto en el inicio».", "Desactiva los programas de alto impacto que no necesitas al encender.", "Reinicia y mide de nuevo."], res: "El arranque suele bajar varios segundos sin desinstalar nada." },
      act: "Revisa tus aplicaciones de arranque, el espacio libre de tu disco y las extensiones de tu navegador. Anota en tu bitácora qué cambiaste y cuánto tarda ahora en encender.",
      err: ["Instalar programas «aceleradores» o limpiadores de registro.", "Llenar el disco hasta el último GB.", "No reiniciar nunca."],
      quiz: [
        { t: "om", p: "¿Cuánto espacio libre conviene dejar en el disco?", o: ["Al menos un 15 %", "0 %", "Exactamente 1 GB", "No importa"], c: 0, e: "Un disco casi lleno vuelve lento el sistema." },
        { t: "om", p: "¿Dónde desactivas los programas que arrancan solos?", o: ["Administrador de tareas → Aplicaciones de arranque", "En el monitor", "En la UEFI", "En la papelera"], c: 0, e: "No borra nada; solo dejan de abrirse solos." },
        { t: "om", p: "¿Qué hacer con los programas que prometen acelerar la PC un 300 %?", o: ["No instalarlos", "Instalar varios", "Pagarlos", "Desactivar el antivirus para usarlos"], c: 0, e: "No hacen nada útil o dañan." },
        { t: "vf", p: "Reiniciar de vez en cuando libera memoria y aplica actualizaciones.", c: true, e: "Al menos una vez por semana." },
        { t: "om", p: "¿Qué se puede borrar sin problema para liberar espacio?", o: ["Archivos temporales y la papelera", "La carpeta Windows", "Los controladores", "El sistema de archivos"], c: 0, e: "Con el Sensor de almacenamiento o manualmente." }
      ],
      res: ["El software acumula programas de inicio, temporales y extensiones.", "Mantén todo actualizado y al menos un 15 % de espacio libre.", "Desactiva programas de inicio que no necesitas.", "Revisa extensiones y seguridad; reinicia cada semana.", "Evita «aceleradores» y limpiadores milagrosos."]
    },
    {
      id: "16-5", t: "El método de 6 pasos", d: "Observar, reproducir, hipótesis, probar una cosa a la vez, solucionar y documentar.", min: 35,
      preg: "Cuando algo falla, ¿por qué cambiar muchas cosas a la vez suele empeorar las cosas?",
      obj: ["Aplicar un método ordenado para resolver fallas.", "Separar síntomas de causas.", "Documentar las soluciones."],
      txt: `Los técnicos no adivinan: siguen un **método** que funciona igual para el [[hardware]] y para el [[software]]. Con él, cualquier persona puede resolver muchas fallas o, al menos, explicarlas bien a quien la ayude.

## Los 6 pasos
1. **Observar.** ¿Qué pasa exactamente? ¿Desde cuándo? ¿Qué cambió antes (una actualización, un programa nuevo, un golpe, una pieza)? Anota los mensajes de error con sus códigos.
2. **Reproducir.** ¿Pasa siempre o a veces? ¿Con qué programa? ¿Después de cuánto tiempo? Si puedes provocar la falla a voluntad, podrás comprobar si la arreglaste.
3. **Formular una hipótesis.** Con base en lo observado, ¿qué es lo más probable? Empieza por lo **más sencillo y más común** (un cable flojo antes que una placa dañada).
4. **Probar una cosa a la vez.** Cambia **un solo factor** y vuelve a probar. Si cambias tres cosas y se arregla, no sabrás cuál fue; si empeora, tampoco sabrás qué deshacer.
5. **Solucionar.** Aplica la solución que funcionó y comprueba que el problema no vuelve.
6. **Documentar.** Anota en tu bitácora el problema, la causa y la solución. La próxima vez lo resolverás en minutos.

## Divide y vencerás
Muchas veces ayuda **aislar** la falla:
- ¿Es **hardware** o **software**? Si falla también en el modo seguro o al arrancar desde una USB con otro sistema, probablemente es hardware.
- ¿Es la **computadora** o el **periférico**? Prueba el monitor, el cable o el mouse en otro equipo.
- ¿Es **mi equipo** o la **red**? Si ningún aparato tiene internet, el problema está en el router o el proveedor.
- **Intercambia piezas** sospechosas por otras que funcionan (un cable, un módulo de RAM).

## Antes de tocar nada
- **Respalda** lo importante si el equipo todavía funciona.
- Reinicia: resuelve más problemas de los que parece.
- Busca el **mensaje de error exacto** en internet (en sitios confiables).

## Cuándo pedir ayuda
Si el problema involucra la fuente de poder, olores a quemado, líquidos derramados, una batería hinchada o datos muy valiosos sin respaldo, **detente** y acude a un técnico. Describe lo que observaste: tus notas le ahorrarán tiempo (y a ti, dinero).

?> El [asistente de diagnóstico](#/simulacion/S16) aplica este método con preguntas para los problemas más comunes.`,
      fig: "diagnostico", figTxt: "Seis pasos para resolver cualquier falla.",
      vida: "Cuando llamas al soporte técnico, la persona te hace preguntas: «¿desde cuándo?», «¿qué cambió?», «¿ya reinició?». Está aplicando los primeros pasos del método.",
      ej: { enun: "Tu laptop no tiene sonido. Aplica el método.", pasos: ["Observar: no hay sonido en ninguna app desde ayer; ayer instalaste una actualización.", "Reproducir: pasa siempre, con bocinas y con audífonos.", "Hipótesis: problema de software o de la salida elegida, no de las bocinas (fallan también los audífonos).", "Probar una cosa: revisar la salida de audio elegida → estaba en «HDMI»; cambiarla a bocinas.", "Solución: vuelve el sonido.", "Documentar: «tras actualizar, cambió la salida de audio a HDMI»."], res: "Con el método se encontró la causa sin reinstalar nada." },
      act: "Usa el asistente de diagnóstico con tres problemas distintos. Elige una falla que hayas tenido alguna vez y escríbela con los 6 pasos.", sim: "S16",
      err: ["Cambiar varias cosas a la vez.", "Empezar por lo más complicado.", "No anotar la solución."],
      quiz: [
        { t: "om", p: "¿Cuál es el primer paso del método?", o: ["Observar y anotar los síntomas", "Formatear", "Comprar piezas", "Abrir la fuente"], c: 0, e: "Y qué cambió antes de la falla." },
        { t: "om", p: "¿Por qué probar una cosa a la vez?", o: ["Para saber qué cambio resolvió o empeoró el problema", "Porque es más rápido cambiar todo", "Por costumbre", "No importa"], c: 0, e: "Aísla la causa." },
        { t: "om", p: "Ningún aparato de la casa tiene internet. ¿Dónde está el problema probablemente?", o: ["En el router, el módem o el proveedor", "En la tarjeta gráfica de tu PC", "En el teclado", "En la pasta térmica"], c: 0, e: "Divide y vencerás." },
        { t: "vf", p: "Conviene empezar por las causas más sencillas y comunes.", c: true, e: "Un cable flojo antes que una placa dañada." },
        { t: "om", p: "¿Cuándo detenerte y acudir a un técnico?", o: ["Si huele a quemado o hay una batería hinchada", "Si el mouse no tiene pilas", "Si el sonido está en silencio", "Nunca"], c: 0, e: "También ante líquidos o la fuente." }
      ],
      res: ["Observar, reproducir, hipótesis, probar una cosa a la vez, solucionar y documentar.", "Empieza por lo más sencillo y común.", "Aísla: hardware o software, equipo o periférico, equipo o red.", "Respalda y reinicia antes de cambiar cosas.", "Pide ayuda ante riesgos o datos valiosos sin respaldo."]
    },
    {
      id: "16-6", t: "No enciende, no da imagen o pita", d: "Árbol de decisiones; códigos de pitidos y LED de la placa.", min: 40,
      preg: "Presionas el botón y no pasa nada. O enciende pero la pantalla queda negra. ¿Por dónde empiezas?",
      obj: ["Diagnosticar una computadora que no enciende.", "Diagnosticar una que enciende sin imagen.", "Interpretar pitidos y luces de diagnóstico."],
      txt: `Son las fallas que más asustan, pero muchas tienen solución sencilla. Distingue primero **cuál** de los dos casos tienes.

## Caso A: no enciende nada (ni luces ni ventiladores)
1. **Energía:** ¿el cable está bien conectado en la pared y en el equipo? ¿El contacto funciona (pruébalo con una lámpara)? ¿La extensión o el regulador están encendidos?
2. **Interruptor trasero** de la fuente en «I» (lección 9.1).
3. **Laptop:** conecta el cargador original 30 minutos; revisa que la luz del cargador encienda. Prueba un **restablecimiento** manteniendo presionado el botón de encendido 30 segundos (sin cargador ni batería si es removible).
4. **PC armada recientemente:** revisa que el cable **POWER SW** del panel frontal esté en sus pines (lección 15.7).
5. Si todo eso está bien, el principal sospechoso es la **fuente de poder** (escritorio) o el **cargador/placa** (laptop). La fuente se prueba con otra fuente; nunca se abre.

## Caso B: enciende (ventiladores giran) pero no hay imagen
1. **Monitor:** ¿está encendido, en la entrada correcta (HDMI 1, DP…)? ¿El cable está firme? Prueba otro cable.
2. **Salida correcta:** con tarjeta gráfica, el monitor va en la **tarjeta**, no en la placa (lección 7.6).
3. **Paciencia** en el primer arranque o tras cambiar la RAM: puede tardar en entrenar la memoria.
4. **Pitidos o luces de diagnóstico:** te dicen qué falló en el [[POST]].

| Señal | Qué revisar |
|---|---|
| LED **DRAM** o pitidos repetidos largos | RAM: retirar y volver a insertar hasta el clic; probar un solo módulo |
| LED **VGA** | Tarjeta gráfica: asentarla y conectar sus cables de energía |
| LED **CPU** | Cable EPS; procesador bien colocado; compatibilidad con la UEFI |
| LED **BOOT** | No encuentra disco de arranque: revisar SSD y orden de arranque |

Los códigos de pitidos cambian según el fabricante de la UEFI: búscalos en el manual de tu placa.

5. **Borrar la configuración (CMOS)** si cambiaste algo en la UEFI antes de la falla (lección 7.7).

## Si enciende y se apaga enseguida
Puede ser un **cortocircuito** (un tornillo suelto, un separador de sobra), la fuente protegiéndose, o el procesador sin enfriamiento. Apaga, desenchufa y revisa.

## Laptop con pantalla negra pero encendida
Conecta un **monitor externo**: si ahí se ve la imagen, el problema es la pantalla o su cable interno; si tampoco, es la placa o la memoria.

?> El [asistente de diagnóstico](#/simulacion/S16) te guía por estas preguntas paso a paso.`,
      fig: "diagnostico", figTxt: "Aplica el método: de lo más simple a lo más complejo.",
      vida: "Una gran parte de las PC que «no dan imagen» después de una limpieza tienen la RAM o la tarjeta gráfica un poco salidas de su ranura por el movimiento. Volver a asentarlas lo resuelve.",
      ej: { enun: "Después de limpiar tu PC, enciende pero no da imagen y la placa muestra la luz DRAM. ¿Qué haces?", pasos: ["Apaga, desenchufa y descárgate de estática.", "Retira los módulos de RAM.", "Vuelve a insertarlos con firmeza hasta el clic, en las ranuras que indica el manual.", "Enciende: si sigue la luz, prueba con un solo módulo en la ranura principal."], res: "Normalmente vuelve la imagen: la RAM se había movido al limpiar." },
      act: "Busca el manual de tu placa (o de tu laptop) y anota qué significan sus luces de diagnóstico o sus pitidos. Recorre en el asistente el caso «Enciende pero no da imagen».", sim: "S16",
      err: ["Pensar que la placa murió sin revisar el monitor y los cables.", "Conectar el monitor a la placa teniendo tarjeta gráfica.", "Abrir la fuente para revisarla."],
      quiz: [
        { t: "om", p: "La PC no enciende nada. ¿Qué revisas primero?", o: ["Cable, contacto e interruptor trasero de la fuente", "La tarjeta gráfica", "El antivirus", "El fondo de pantalla"], c: 0, e: "Lo más sencillo primero." },
        { t: "om", p: "La placa muestra la luz VGA. ¿Qué revisas?", o: ["La tarjeta gráfica y sus cables de energía", "La RAM", "El teclado", "La red"], c: 0, e: "VGA = video." },
        { t: "om", p: "Una laptop está encendida pero su pantalla negra. Conectas un monitor externo y sí se ve. ¿Qué falla?", o: ["La pantalla de la laptop o su cable interno", "El procesador", "La RAM", "La fuente de la pared"], c: 0, e: "El resto del equipo funciona." },
        { t: "vf", p: "Los códigos de pitidos son iguales en todas las placas.", c: false, e: "Cambian según el fabricante: revisa el manual." },
        { t: "om", p: "Tras limpiar la PC no da imagen y se enciende la luz DRAM. ¿Qué haces?", o: ["Reasentar la RAM hasta el clic", "Comprar otra PC", "Formatear", "Cambiar el monitor"], c: 0, e: "Se movió al limpiar." }
      ],
      res: ["Distingue «no enciende nada» de «enciende sin imagen».", "Sin energía: cable, contacto, interruptor, botón y fuente.", "Sin imagen: monitor, salida correcta, paciencia y luces o pitidos.", "DRAM → RAM; VGA → gráfica; CPU → EPS o procesador; BOOT → disco.", "Borrar la CMOS ayuda si cambiaste la configuración."]
    },
    {
      id: "16-7", t: "Está lenta, se congela o se reinicia", d: "RAM, disco, temperatura y programas maliciosos.", min: 40,
      preg: "«Mi computadora está lenta» es la queja más común. ¿Cómo encontrar la causa real?",
      obj: ["Diagnosticar la lentitud con el Administrador de tareas.", "Relacionar congelamientos y reinicios con sus causas.", "Aplicar soluciones según la causa."],
      txt: `«Lenta» puede tener muchas causas. El **[[Administrador de tareas]]** (Ctrl + Mayús + Esc) es tu herramienta principal: mira qué recurso está al **100 %**.

## Si la lentitud es constante
| Lo que ves al 100 % | Causa probable | Qué hacer |
|---|---|---|
| **Disco** (con disco duro) | El disco duro es el cuello de botella | Cambiar a SSD (lección 16.10); revisar su salud SMART |
| **Disco** (con SSD) | Actualización, antivirus o un programa | Ver qué proceso lo usa; dejar espacio libre |
| **Memoria** | Falta RAM | Cerrar programas y pestañas; desactivar programas de inicio; ampliar RAM |
| **CPU** | Un programa acapara el procesador | Identificarlo; si no lo reconoces, analizar con antivirus |
| Nada en especial | Muchos programas de inicio, disco casi lleno, actualizaciones | Mantenimiento del software (lección 16.4) |

## Si se pone lenta tras un rato de uso
Probablemente es **calor**: el procesador frena (throttling). Revisa temperaturas, polvo y pasta térmica (lecciones 16.2 y 16.3).

## Si se congela (deja de responder)
- **Un solo programa:** finalízalo en el Administrador de tareas y actualízalo o reinstálalo.
- **Todo el equipo, a veces:** revisa temperaturas, la salud del disco (SMART) y la RAM (herramienta de diagnóstico de memoria del sistema).
- **Tras instalar algo:** desinstálalo o usa un punto de restauración (lección 16.8).

## Si se reinicia o se apaga sola
| Cuándo | Causa probable |
|---|---|
| Al jugar o con carga pesada | Calor excesivo o fuente insuficiente |
| En cualquier momento, con pantalla azul | Controlador, RAM o disco (lección 16.8) |
| Al moverla o tocarla | Cable o pieza floja |
| Al instalar actualizaciones | Reinicio programado (normal) |

## Programas maliciosos
Si la lentitud llegó con anuncios, ventanas extrañas, un navegador cambiado o un procesador ocupado sin razón: desconecta internet y haz un análisis completo (lección 14.2).

## Lentitud de internet
Si lo lento es abrir páginas pero lo demás va bien, el problema puede ser la red (lección 16.9).

?> Anota en tu bitácora cuándo y cómo aparece la lentitud: los patrones (siempre al jugar, siempre por la mañana) señalan la causa.`,
      fig: "diagnostico", figTxt: "El Administrador de tareas muestra qué recurso es el cuello de botella.",
      vida: "Una causa muy común de lentitud en laptops antiguas es un disco duro al 100 % durante varios minutos tras encender. Cambiarlo por un SSD suele ser la mejor inversión para alargar su vida.",
      ej: { enun: "Tu PC se reinicia sola, siempre después de unos 20 minutos de juego, sin pantalla azul. ¿Qué haces?", pasos: ["Observa: solo pasa con carga pesada.", "Hipótesis 1: calor. Mide temperaturas mientras juegas.", "Si están normales, hipótesis 2: fuente insuficiente. Calcula el consumo con la calculadora C3.", "Prueba una cosa a la vez: limpia y mejora el enfriamiento, o prueba con una fuente de más potencia."], res: "Se identifica si es calor o fuente probando una causa a la vez." },
      act: "Abre el Administrador de tareas cuando tu equipo esté lento y anota qué recurso está más alto y qué proceso lo usa. Recorre en el asistente el caso «Está muy lenta».", sim: "S16",
      err: ["Formatear sin averiguar la causa.", "Comprar más RAM cuando el problema era el disco duro.", "Ignorar la temperatura."],
      quiz: [
        { t: "om", p: "El disco está al 100 % constantemente en una PC con disco duro. ¿Qué solución da más resultado?", o: ["Cambiar a un SSD", "Comprar un monitor nuevo", "Cambiar el mouse", "Borrar el fondo de pantalla"], c: 0, e: "El disco duro es el cuello de botella." },
        { t: "om", p: "La PC se pone lenta tras un rato de uso intenso. ¿Qué sospechas?", o: ["Calor y throttling", "Falta de wifi", "Un teclado roto", "La pila CMOS"], c: 0, e: "Revisa polvo y pasta." },
        { t: "om", p: "La memoria está al 100 %. ¿Qué haces?", o: ["Cerrar programas y pestañas o ampliar RAM", "Cambiar el disco", "Desactivar el antivirus", "Subir el brillo"], c: 0, e: "También revisar programas de inicio." },
        { t: "vf", p: "Si la PC se reinicia solo al jugar, puede ser calor o una fuente insuficiente.", c: true, e: "Pruébalas una a la vez." },
        { t: "om", p: "¿Qué herramienta muestra qué recurso está al 100 %?", o: ["El Administrador de tareas", "La calculadora", "El reproductor de música", "El navegador"], c: 0, e: "Ctrl + Mayús + Esc." }
      ],
      res: ["Usa el Administrador de tareas para ver qué recurso está al 100 %.", "Disco duro al 100 %: un SSD; memoria al 100 %: menos programas o más RAM.", "Lentitud tras un rato: calor y throttling.", "Congelamientos: temperatura, disco, RAM o un programa recién instalado.", "Reinicios con carga: calor o fuente."]
    },
    {
      id: "16-8", t: "Pantalla azul y arranque fallido", d: "Leer el código, modo seguro y recuperación.", min: 40,
      preg: "Aparece una pantalla azul con una carita triste y la PC se reinicia. ¿Qué te está diciendo?",
      obj: ["Interpretar una pantalla azul.", "Usar el modo seguro y las opciones de recuperación.", "Recuperar un sistema que no arranca."],
      txt: `## La pantalla azul
La **[[pantalla azul]]** de Windows aparece cuando ocurre un error tan grave que el sistema se detiene para proteger tus datos. No es «el fin»: es un **mensaje**. Anota (o fotografía con el celular) el **código de detención**, por ejemplo:

| Código | Causa frecuente |
|---|---|
| MEMORY_MANAGEMENT | RAM con fallas o mal configurada (XMP inestable) |
| IRQL_NOT_LESS_OR_EQUAL | Un controlador defectuoso |
| CRITICAL_PROCESS_DIED | Archivos del sistema dañados |
| INACCESSIBLE_BOOT_DEVICE | Problema con el disco o su configuración |
| VIDEO_TDR_FAILURE | Controlador o tarjeta gráfica |

Busca el código exacto en el sitio de soporte de Microsoft o en fuentes confiables. En Linux, el equivalente es el «kernel panic»; en macOS, el equipo se reinicia y muestra un aviso.

## Qué hacer
1. **¿Qué cambió?** Un controlador nuevo, una actualización, más RAM, XMP activado.
2. **Deshacer** ese cambio: revertir el controlador, desinstalar la actualización, desactivar XMP.
3. Probar la **RAM** con la herramienta de diagnóstico de memoria.
4. Revisar la **salud del disco** (SMART).
5. Reparar archivos del sistema con las herramientas integradas.

## El modo seguro
Arranca Windows con **lo mínimo**: controladores básicos y sin programas de inicio. Si en modo seguro no hay problemas, la causa es un **controlador o un programa**, no el hardware. Desde ahí puedes desinstalar lo que causa el fallo.

## El entorno de recuperación de Windows
Si Windows falla al arrancar dos o tres veces seguidas, entra solo a la **recuperación**. También se puede abrir desde Configuración → Sistema → Recuperación → Inicio avanzado. Opciones:
- **Reparación de inicio:** corrige problemas de arranque.
- **Restaurar sistema:** vuelve a un **punto de restauración** anterior sin tocar tus documentos.
- **Desinstalar actualizaciones.**
- **Configuración de inicio:** entrar al modo seguro.
- **Restablecer este equipo:** reinstala Windows; puedes **conservar tus archivos** o borrar todo.

## Si nada funciona
1. Recupera tus archivos (desde el entorno de recuperación, una USB de Linux en modo vivo o conectando el disco a otra PC).
2. Reinstala el sistema (lección 11.10).
3. Si el problema sigue con un sistema limpio, es **hardware**: RAM, disco o placa.

?> Activa y crea **puntos de restauración** antes de cambios importantes: son una red de seguridad muy útil.`,
      fig: "arranque", figTxt: "Si el arranque falla, el paso donde se detiene orienta el diagnóstico.",
      vida: "Muchas pantallas azules aparecen justo después de activar XMP en la RAM o de instalar un controlador nuevo de la tarjeta gráfica. Deshacer ese cambio suele resolverlo.",
      ej: { enun: "Desde que activaste XMP, aparecen pantallas azules con MEMORY_MANAGEMENT. ¿Qué haces?", pasos: ["Relaciona el cambio (XMP) con el código (memoria).", "Entra a la UEFI y desactiva XMP.", "Si desaparecen, actualiza la UEFI o prueba un perfil de velocidad menor.", "Si siguen, prueba la RAM con la herramienta de diagnóstico y módulo por módulo."], res: "Generalmente el perfil de memoria era inestable en esa placa." },
      act: "Busca en tu sistema la opción de crear un punto de restauración y crea uno. Averigua cómo entrar al modo seguro y al entorno de recuperación en tu equipo.",
      err: ["Ignorar el código de la pantalla azul.", "Reinstalar todo sin intentar deshacer el último cambio.", "No tener puntos de restauración ni respaldos."],
      quiz: [
        { t: "om", p: "¿Qué debes anotar de una pantalla azul?", o: ["El código de detención", "El color exacto", "La hora del reloj", "Nada"], c: 0, e: "Indica la causa probable." },
        { t: "om", p: "¿Qué indica que en modo seguro no haya problemas?", o: ["Que la causa es un controlador o programa", "Que la fuente está rota", "Que el monitor falla", "Que no hay internet"], c: 0, e: "El modo seguro usa lo mínimo." },
        { t: "om", p: "¿Qué hace «Restaurar sistema»?", o: ["Vuelve a un punto anterior sin tocar tus documentos", "Borra todos tus archivos", "Formatea la USB", "Cambia el idioma"], c: 0, e: "Requiere tener puntos de restauración." },
        { t: "vf", p: "«Restablecer este equipo» puede conservar tus archivos.", c: true, e: "O borrar todo, según elijas." },
        { t: "om", p: "Si el problema sigue con un sistema recién instalado, probablemente es…", o: ["Hardware", "Un fondo de pantalla", "El correo", "Una contraseña"], c: 0, e: "RAM, disco o placa." }
      ],
      res: ["La pantalla azul es un mensaje: anota el código.", "Deshaz el último cambio: controlador, actualización, XMP.", "El modo seguro separa problemas de software y de hardware.", "La recuperación ofrece reparar, restaurar y restablecer.", "Si falla con un sistema limpio, es hardware."]
    },
    {
      id: "16-9", t: "Internet, wifi, sonido e impresora", d: "Las soluciones más comunes.", min: 40,
      preg: "No hay internet, no se oye nada o la impresora no imprime. ¿Hay pasos que sirvan para casi todos los casos?",
      obj: ["Resolver los problemas más comunes de red.", "Resolver problemas de sonido.", "Resolver problemas de impresión."],
      txt: `Estos son los problemas cotidianos más frecuentes. Aplica el método: empieza por lo simple.

## Sin internet
**¿Falla en todos los aparatos o solo en uno?**
- **En todos:** el problema está en el router, el módem o el proveedor.
  1. Revisa las luces del módem y del router.
  2. Reinicia: desconecta el módem y el router 30 segundos, conecta primero el módem, espera, luego el router y espera 2 minutos.
  3. Si sigue igual, consulta si tu proveedor tiene una falla en tu zona.
- **Solo en un aparato:**
  1. Desactiva y activa el wifi (o el modo avión).
  2. «Olvida» la red y vuelve a conectarte con la contraseña.
  3. Prueba con cable si es posible.
  4. Reinicia el aparato.
  5. Usa el **solucionador de problemas de red** del sistema.
  6. Revisa que no tenga una VPN o un programa que bloquee la red.

**Wifi lento:** acércate al router, cambia de banda (2,4 o 5 GHz), revisa cuántos aparatos están descargando (lecciones 13.6 y 13.10).

**Abre algunas páginas y otras no:** puede ser un problema de **[[DNS]]**: reinicia el router o prueba otro servidor DNS.

## Sin sonido
1. ¿El **volumen** está arriba y sin silencio, tanto en el sistema como en la app?
2. ¿La **salida** elegida es la correcta (bocinas, audífonos, HDMI, bluetooth)?
3. ¿Las bocinas están encendidas y conectadas al conector **verde**?
4. Prueba otros audífonos o bocinas.
5. Usa el **solucionador de problemas de sonido** y revisa el controlador de audio.
6. **Micrófono:** revisa los **permisos** de privacidad y que esté elegido el correcto.

## La impresora no imprime
1. ¿Está **encendida**, con **papel** y sin **atascos**? ¿Tiene tinta o tóner?
2. ¿Está **conectada** (USB o a la misma red wifi)?
3. En el programa, ¿elegiste la **impresora correcta**?
4. Abre la **cola de impresión**: cancela trabajos atorados y vuelve a enviar.
5. Reinicia la impresora y la computadora.
6. Reinstala el **controlador** desde la página oficial (lección 10.8).

## Un truco universal
Muchos de estos problemas se resuelven **reiniciando** el aparato. No es magia: libera memoria, reinicia procesos atorados y renegocia conexiones.

?> Si un problema vuelve una y otra vez, anótalo en la bitácora con fecha y hora: ayuda a descubrir patrones (por ejemplo, el wifi falla siempre cuando se usa el microondas).`,
      fig: "red", figTxt: "Para la red: ¿falla toda la casa o solo un aparato?",
      vida: "Si la impresora wifi «desaparece», muchas veces el router le asignó otra dirección IP o la impresora se conectó a otra red. Reiniciarla y volver a agregarla suele resolverlo.",
      ej: { enun: "Tu celular tiene internet, pero tu laptop no. ¿Qué haces?", pasos: ["El problema es de la laptop, no del router.", "Desactiva y activa el wifi de la laptop.", "Olvida la red y vuelve a conectarte.", "Ejecuta el solucionador de problemas de red; si sigue, reinicia la laptop."], res: "Normalmente se recupera la conexión sin tocar el router." },
      act: "Recorre en el asistente el caso «No hay internet». Escribe tu propia lista corta de pasos para el sonido y la impresora de tu casa.", sim: "S16",
      err: ["Reiniciar el router cuando solo falla un aparato.", "No revisar la salida de sonido elegida.", "Enviar el mismo documento muchas veces a una impresora con la cola atorada."],
      quiz: [
        { t: "om", p: "Ningún aparato de la casa tiene internet. ¿Qué haces primero?", o: ["Reiniciar módem y router", "Formatear la laptop", "Cambiar la tarjeta gráfica", "Comprar otro celular"], c: 0, e: "El problema está en la red o el proveedor." },
        { t: "om", p: "No hay sonido en la PC. ¿Qué revisas?", o: ["Volumen, salida elegida y conexión de las bocinas", "La pasta térmica", "La RAM", "La pila CMOS"], c: 0, e: "Lo más simple primero." },
        { t: "om", p: "La impresora no imprime. ¿Qué revisas en la computadora?", o: ["La cola de impresión y la impresora elegida", "El fondo de pantalla", "La tarjeta gráfica", "El mouse"], c: 0, e: "Cancela trabajos atorados." },
        { t: "vf", p: "Reiniciar resuelve muchos problemas comunes.", c: true, e: "Libera memoria y reinicia procesos." },
        { t: "om", p: "Algunas páginas abren y otras no. ¿Qué puede fallar?", o: ["El DNS", "El monitor", "La fuente", "El teclado"], c: 0, e: "Reinicia el router o prueba otro DNS." }
      ],
      res: ["Sin internet: ¿falla toda la casa (router o proveedor) o un aparato?", "Reiniciar módem y router en orden resuelve muchos casos.", "Sin sonido: volumen, salida elegida, conexión y permisos del micrófono.", "Impresora: encendido, papel, conexión, impresora elegida, cola y controlador.", "Reiniciar es un truco universal."]
    },
    {
      id: "16-10", t: "Mejorar una PC vieja", d: "SSD y RAM; cuándo reparar y cuándo cambiar; reciclaje responsable.", min: 35,
      preg: "Tu computadora tiene 8 años y va lentísima. ¿Hay que tirarla o se puede rescatar?",
      obj: ["Elegir las mejoras con más impacto para una PC antigua.", "Decidir entre reparar, mejorar o cambiar.", "Desechar o reutilizar equipos de forma responsable."],
      txt: `Muchas computadoras «viejas» solo necesitan un [[SSD]] o más [[memoria RAM]]; es decir, una o dos mejoras para servir varios años más.

## Las mejoras con más impacto
| Mejora | Impacto | Cuándo conviene |
|---|---|---|
| **Disco duro → SSD** | Enorme: arranque y programas varias veces más rápidos | Si tiene disco duro como disco principal |
| **Más RAM** | Grande si se llena | Si tiene 4–8 GB y la memoria llega al 90 % |
| **Limpieza y pasta térmica** | Grande si se calentaba | Si frena por calor |
| **Reinstalar el sistema** | Mediano | Si acumuló años de programas |
| **Sistema ligero (Linux)** | Grande en equipos muy antiguos | Si ya no recibe actualizaciones o no aguanta las versiones nuevas |
| **Tarjeta gráfica** | Solo para juegos | Si el resto del equipo está equilibrado |

## Cambiar a SSD
1. Respalda todo.
2. Compra un SSD del formato que acepte el equipo (2,5" SATA o M.2).
3. **Clona** el disco viejo al SSD con un programa de clonación, o instala el sistema desde cero en el SSD y copia tus archivos.
4. Usa el disco duro viejo como almacenamiento extra o en una carcasa externa para respaldos.

## Ampliar la RAM
Revisa el tipo (DDR3, DDR4…), formato y máximo que acepta el equipo, y cuántas ranuras libres hay (lección 5.5).

## ¿Reparar, mejorar o cambiar?
Considera:
- **Costo de la mejora** frente al de un equipo nuevo equivalente. Si la reparación cuesta más de la mitad de uno nuevo, suele convenir cambiar.
- **Soporte:** si el procesador ya no admite un sistema con actualizaciones de seguridad, quizá Linux le dé vida; si necesitas Windows actual, hay que cambiar.
- **Uso:** para navegar, escribir y videollamadas, una PC de 8 años con SSD suele bastar; para juegos modernos o edición pesada, no.

## Segunda vida
Una computadora antigua puede servir como equipo para niños, servidor de archivos o de respaldos en casa, centro multimedia, o donarse a una escuela u organización.

## Reciclaje responsable
La basura electrónica contiene metales valiosos y materiales tóxicos (plomo, mercurio, baterías de litio). **No la tires a la basura común**:
1. **Respalda** tus datos.
2. **Borra** el disco de forma segura (restablecer con «limpiar la unidad» o herramientas de borrado) o quita el disco y guárdalo.
3. Lleva el equipo a un **centro de reciclaje electrónico**, a programas de acopio o a tiendas que lo reciban.
4. Las **baterías** van a puntos de reciclaje específicos; nunca a la basura ni al fuego.

?> Cambiar un disco duro por un SSD suele ser la mejora más barata y la que más se nota en toda la historia de una computadora.`,
      fig: "jerarquia", figTxt: "Pasar del disco duro al SSD es el salto más grande de la jerarquía.",
      vida: "Muchas escuelas y organizaciones reciben computadoras donadas: con un SSD y un sistema actualizado, una PC que ibas a tirar puede servir a otros estudiantes durante años.",
      ej: { enun: "Laptop de 7 años: disco duro de 500 GB, 4 GB de RAM (con una ranura libre), procesador que aún admite el sistema actual. Uso: estudio. ¿Qué haces?", pasos: ["Cambia el disco duro por un SSD de 500 GB.", "Agrega un módulo de 8 GB del tipo correcto para llegar a 12 GB.", "Limpia las rejillas y reinstala el sistema limpio.", "Compara el costo con una laptop nueva: suele ser mucho menor."], res: "La laptop vuelve a ser ágil para estudiar por poco dinero." },
      act: "Evalúa tu computadora (o una vieja de tu casa): tipo de disco, RAM, edad y uso. Decide qué mejora le darías y estima su costo frente a un equipo nuevo.",
      err: ["Tirar una computadora que solo necesitaba un SSD.", "Desechar equipos sin borrar los datos.", "Tirar baterías a la basura común."],
      quiz: [
        { t: "om", p: "¿Qué mejora suele notarse más en una PC antigua con disco duro?", o: ["Cambiar a un SSD", "Cambiar el gabinete", "Cambiar el mouse", "Poner luces"], c: 0, e: "Arranca y abre programas mucho más rápido." },
        { t: "om", p: "¿Qué haces antes de donar o reciclar una computadora?", o: ["Respaldar y borrar el disco de forma segura", "Nada", "Quitarle el monitor", "Pintarla"], c: 0, e: "Protege tus datos." },
        { t: "om", p: "¿Dónde van las baterías usadas?", o: ["A puntos de reciclaje específicos", "A la basura común", "Al fuego", "Al drenaje"], c: 0, e: "Contienen materiales peligrosos." },
        { t: "vf", p: "Una PC antigua puede tener una segunda vida como servidor de respaldos o centro multimedia.", c: true, e: "O donarse." },
        { t: "om", p: "¿Cuándo suele convenir cambiar en lugar de reparar?", o: ["Si la reparación cuesta más de la mitad de uno nuevo", "Siempre", "Nunca", "Cuando el teclado está sucio"], c: 0, e: "Considera también el soporte y el uso." }
      ],
      res: ["SSD y más RAM son las mejoras con más impacto.", "Limpieza, pasta y reinstalación también ayudan.", "Linux puede revivir equipos muy antiguos.", "Compara costo, soporte y uso para decidir.", "Recicla de forma responsable y borra tus datos."]
    }
  ]
});
