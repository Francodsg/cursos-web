// Estructura general del curso. Los módulos se añaden desde datos/modulo-XX.js.
window.CURSO = {
  titulo: "Cómo funciona el cuerpo humano: sueño, energía y salud",
  niveles: [
    { n:0, nombre:"Bienvenida", desc:"Cómo funciona el curso y qué significa que sea educación general y no consejo médico." },
    { n:1, nombre:"El cuerpo por dentro", desc:"Células, tejidos, órganos y los sistemas del cuerpo trabajando juntos." },
    { n:2, nombre:"El sueño", desc:"Por qué dormimos, el reloj biológico, las fases del sueño y cómo dormir mejor." },
    { n:3, nombre:"Energía, alimentación y estimulantes", desc:"Metabolismo, calorías y ATP, azúcar y nutrientes, hidratación y cafeína." },
    { n:4, nombre:"Movimiento y mente", desc:"Qué le hace el ejercicio al cuerpo y cómo funcionan el estrés, la ansiedad y las emociones." },
    { n:5, nombre:"Hábitos para la vida diaria", desc:"Rutinas de sueño, comida, movimiento, descanso y pantallas, y tu plan de 30 días." }
  ],
  modulos: [],
  rutas: [
    { id:"completa", nombre:"Ruta completa", desc:"Todos los módulos en orden, de M0 a M11.", modulos:null },
    { id:"expres", nombre:"Ruta exprés", desc:"Solo las lecciones esenciales (★), unas 22 horas.", soloEsenciales:true },
    { id:"duermo-mal", nombre:"Duermo mal", desc:"Sueño, cafeína y hábitos para descansar mejor.", modulos:["m3","m4","m8","m11"] },
    { id:"cansado", nombre:"Siempre cansado", desc:"Las causas más comunes de la falta de energía.", modulos:["m4","m5","m6","m8"] },
    { id:"comer-mejor", nombre:"Comer mejor", desc:"Energía, azúcar y nutrientes sin dietas extremas.", modulos:["m5","m6","m7"] },
    { id:"estres", nombre:"Estrés y ánimo", desc:"Movimiento, manejo del estrés y hábitos que protegen la mente.", modulos:["m9","m10","m11"] }
  ],
  sims: {
    S1:{ t:"Mapa interactivo del cuerpo", d:"Toca cada sistema para ver sus órganos, qué hace y con qué otros sistemas colabora.", m:"m1" },
    S2:{ t:"Termostato de la homeostasis", d:"Cambia la temperatura del ambiente y observa cómo el cuerpo responde con sudor o escalofríos.", m:"m1" },
    S3:{ t:"Hipnograma de una noche", d:"Cambia la hora de dormir, la cafeína, el alcohol y las pantallas y mira cómo cambian las fases del sueño.", m:"m3" },
    S4:{ t:"Reloj circadiano y presión de sueño", d:"El modelo de dos procesos: la adenosina que se acumula y el reloj que marca el día.", m:"m3" },
    S5:{ t:"Sistemas de energía en el ejercicio", d:"Elige una actividad y su duración y mira qué sistema de energía aporta más.", m:"m5" },
    S6:{ t:"Glucosa en sangre según la comida", d:"Compara la curva de glucosa de distintos desayunos y bebidas.", m:"m6" },
    S7:{ t:"Cafeína en sangre a lo largo del día", d:"Agrega bebidas a distintas horas y mira cuánta cafeína queda a la hora de dormir.", m:"m8" },
    S8:{ t:"Respiración guiada", d:"Respiración lenta con exhalación larga, con temporizador y versión sin animación.", m:"m10" },
    S9:{ t:"Lucha o huida", d:"Activa una alarma de estrés y mira qué cambia en cada órgano; luego activa la calma.", m:"m10" }
  },
  calcs: {
    C1:{ t:"Hora para dormir o despertar por ciclos", d:"Calcula horarios que respetan ciclos de unos 90 minutos.", m:"m3" },
    C2:{ t:"Gasto energético estimado", d:"Estimación general del gasto diario con la fórmula de Mifflin-St Jeor y tu nivel de actividad.", m:"m5" },
    C3:{ t:"Agua diaria aproximada", d:"Orientación general de cuánta agua necesitas según tu peso, el calor y el ejercicio.", m:"m7" },
    C4:{ t:"Contador de cafeína del día", d:"Suma las bebidas del día y compáralas con los límites orientativos.", m:"m8" },
    C5:{ t:"Azúcar en bebidas", d:"Convierte los gramos de azúcar de una bebida en cucharaditas y en porcentaje del límite diario.", m:"m6" },
    C6:{ t:"Lector de etiquetas", d:"Escribe los datos de la etiqueta nutrimental y obtén una lectura guiada.", m:"m7" },
    C7:{ t:"Zonas de frecuencia cardiaca", d:"Zonas orientativas de esfuerzo a partir de tu edad y tu pulso en reposo.", m:"m9" },
    C8:{ t:"Deuda de sueño semanal", d:"Compara lo que dormiste en la semana con lo que tu edad necesita.", m:"m4" }
  },
  herrs: {
    H1:{ t:"Diario de sueño de 7 días", d:"Registra a qué hora te acuestas y te levantas, cómo dormiste y qué hiciste antes.", m:"m4" },
    H2:{ t:"Constructor de plato", d:"Arma un plato equilibrado y revisa si tiene verduras, proteína, cereal y agua.", m:"m7" },
    H3:{ t:"Rutina de inicio de 4 semanas", d:"Genera una rutina de movimiento progresiva sin gimnasio, con temporizador.", m:"m9" },
    H4:{ t:"Registro de estrés y ánimo", d:"Anota cada día tu nivel de estrés y ánimo y lo que ayudó. No es un diagnóstico.", m:"m10" },
    H5:{ t:"Plan de 30 días", d:"Elige tres hábitos y marca cada día durante 30 días; con racha, notas y gráfica.", m:"m11" },
    H0:{ t:"Mi punto de partida", d:"Autoevaluación de sueño, energía, comida, movimiento y estrés para comparar al final.", m:"m0" }
  }
};
// Ayudante para que cada archivo de módulo se registre.
window.registrarModulo = function (m) { window.CURSO.modulos.push(m); window.CURSO.modulos.sort(function (a, b) { return a.n - b.n; }); };
