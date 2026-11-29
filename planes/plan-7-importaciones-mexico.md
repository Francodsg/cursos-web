# Plan 8: curso web «Cómo se hacen las importaciones a México»

> Documento de planificación. **Solo en español.** No incluye código.
> Estado: **aprobado sin cambios** el 28 de noviembre de 2026. Sitio: `sitios/importaciones-mexico/` (sitio 11 del `LEEME.md`). Rama: `claude/peaceful-turing-rnonpq`.

---

## 0. Contexto y decisiones

**Lo que hay en el repositorio.** Cada curso es una web estática que se abre con doble clic en `index.html` y funciona sin servidor ni internet: navegación con `#`, datos en archivos `.js`, progreso en `localStorage`, tema claro y oscuro, y pruebas en Node y Playwright. Este curso sigue el patrón más reciente (`sitios/como-funciona-la-electricidad/`: carpetas `js/`, `datos/`, `pruebas/`) y lleva el **texto completo de cada lección**.

| Tema | Decisión |
|---|---|
| Público | Personas desde 16 años sin experiencia: emprendedores, dueños de pymes, vendedores en línea, empleados de compras y logística, estudiantes de comercio exterior. |
| País | México como importador, con la terminología oficial mexicana (pedimento, fracción arancelaria, padrón, agente aduanal, ANAM). |
| Moneda | Pesos (MXN) y dólares (USD), formato `1,234.56`. Tipo de cambio de los ejemplos: **18.50 MXN/USD, ficticio**; el simulador lo deja editar. |
| Cifras que cambian | Etiqueta **«⚠️ Verifica»** con fecha de revisión (noviembre de 2026) y enlace a la fuente oficial. Todas viven en `datos/tasas.js`. |
| Carácter legal | Aviso permanente: contenido educativo, no es asesoría aduanera, fiscal ni legal. |
| Personajes ficticios | **Marisol** («Casa Marisol», Guadalajara, importa de China), **Ramiro** («Refacciones del Norte», Monterrey, compra en Texas) y **Sofía** (cosmética, importa de Corea y España). |
| Términos en inglés | Se evitan. Las siglas de la ICC (EXW, FOB, CIF…) van **junto a su nombre en español**. «Mensajería y paquetería», «agente de carga», «conocimiento de embarque (BL)». |
| Diagramas | **Solo SVG y CSS propios**, con `currentColor`. |

## 1. Investigación: lo que cambió en 2025–2026

1. **Reforma a la Ley Aduanera** (DOF 19/11/2025, vigente desde el 1/1/2026): patente de agente aduanal de hasta 20 años, prorrogable; certificación periódica; sin excluyentes de responsabilidad; más facultades para investigar al importador y la razón de negocio; multas más altas; garantías si el precio declarado es menor al estimado. Reglamento reformado el 23/02/2026.
2. **RGCE 2026** (DOF 27/12/2025); 1.ª modificación 14/05/2026; 2.ª modificación 22/09/2026 (anexos 1, 2 y 22). Anexo 10 publicado el 14/01/2026.
3. **Aranceles 2026 a países sin tratado**: decreto DOF 29/12/2025, vigente desde el 1/1/2026; **1,463 fracciones** con tasas de 5 % a 50 %. Posible decreto adicional de abril de 2026 (fuente secundaria, verificar).
4. **Paquetería**: tasa global de **33.5 %** para países sin tratado (antes 19 %); fecha de inicio por verificar.
5. **MVE y VUTCE**: la VUCEM pasa a ser la VUTCE (decreto de mayo de 2026). La MVE electrónica se pospuso varias veces; último reporte: entrada escalonada de noviembre de 2026 a enero de 2027 (verificar).
6. **Prevalidación**: de $310 a **$350** (regla 1.8.3, según PwC; verificar).
7. **DTA**: 8 al millar sin tratado; cuota fija con tratado ≈ **$461.61** (Anexo 4 RMF 2026; verificar); trato especial para originarias T-MEC (verificar). SCJN confirmó el cobro diferenciado (noviembre de 2026).
8. **T-MEC**: revisión del 1/07/2026 sin extensión a 16 años; sigue vigente, revisiones anuales, vence en 2036 si no se renueva.
9. **UE**: Acuerdo Global Modernizado y Acuerdo Comercial Interino firmados el 22/05/2026; falta la ratificación de México; mientras, aplica el TLCUEM de 2000.
10. **Red de tratados**: 14 TLC con 52 países (SE).
11. **Vapeadores**: prohibidos desde el 16/01/2026, incluida la importación.
12. **IEPS 2026**: bebidas azucaradas ≈ $3.08/L, tabaco 200 %, productos con nicotina, videojuegos violentos (verificar en importación).
13. **Franquicia de pasajeros**: 500 USD por cualquier vía.
14. **Carta Porte**: complemento versión 3.1.
15. **NOMs**: Anexo 2.4.1 actualizado en 2026 (NOM-221, NOM-012-CONAGUA, NOM-033-ENER); prórrogas NOM-001-SCFI y NOM-024-SCFI.

Lo confirmado solo en fuentes secundarias se marca en el sitio como «⚠️ Verifica: dato de fuente secundaria».

## 2. Estructura general

| Nivel | Nombre | Módulos | Lecciones | Duración |
|---|---|---|---|---|
| 0 | Bienvenida | M0 | 3 | 1 h 10 |
| 1 | Fundamentos: qué es importar y quién participa | M1–M4 | 33 | 22 h 20 |
| 2 | Clasificar, documentar y calcular | M5–M9 | 46 | 32 h 35 |
| 3 | Logística y despacho paso a paso | M10–M13 | 39 | 28 h 20 |
| 4 | Tratados, origen, NOMs y permisos | M14–M18 | 46 | 32 h 10 |
| 5 | El negocio de importar | M19–M23 | 41 | 28 h 55 |
| 6 | Riesgos, casos prácticos y proyecto final | M24–M27 | 35 | 28 h 10 |
| **Total** | | **28 módulos** | **243 lecciones** | **173 h 40 min** |

Incluye lecciones (9,425 min), quizzes de módulo (680 min), cinco exámenes de nivel de 45 min y el examen final de 90 min.

### 2.1 Plantilla de cada lección
1. Situación inicial con Marisol, Ramiro o Sofía. 2. Objetivos (2–3). 3. Explicación con subtítulos, tablas y diagramas SVG. 4. «Base legal». 5. «⚠️ Verifica» en lecciones con cifras o requisitos que cambian. 6. Ejemplo resuelto con cifras «ejemplo estimado». 7. En la práctica. 8. Errores frecuentes (3–5). 9. Actividad con solución desplegable. 10. Mini-quiz de 5 preguntas. 11. Resumen en 5 puntos, glosario y siguiente lección.
Lecciones ★ = ruta exprés (≈ 60 h).

### 2.2 Rutas
- Completa: M0 → M27. · Exprés: solo ★.
- «Importar de China»: M4, M5, M8, M10–M12, M17, M20, M25.
- «Importar de EE. UU. con T-MEC»: M4, M8, M10, M11, M12.3–12.4, M14, M15.
- «Comprar por paquetería»: M1, M8, M13.8–13.10, M18.8.
- «Cumplimiento y riesgos»: M3, M16–M18, M23–M25.
- Modo libre: no se bloquea nada; solo el certificado exige aprobar los exámenes.

## 3. Contenido por módulo

### NIVEL 0 · Bienvenida
**M0. Bienvenida — 1 h 10.** 0.1 ★ Qué aprenderás (15) · 0.2 Cómo estudiar con esta web (15) · 0.3 ★ Cifras que cambian y cómo verificarlas (25). Diagnóstico de 10 preguntas sin calificación (15).

### NIVEL 1 · Fundamentos
**M1. Qué es importar — 4 h 55.** 1.1 ★ Qué es importar y exportar (30) · 1.2 Qué importa México y de dónde (35) · 1.3 ★ Formas de traer mercancía (35) · 1.4 ★ Vocabulario esencial (30) · 1.5 ★ El viaje de una mercancía en 10 pasos, D2 (40) · 1.6 Las aduanas de México, D18 (35) · 1.7 Breve historia (30) · 1.8 ¿Persona física o moral? (35). Quiz 15 (25).

**M2. Quiénes participan — 5 h 15.** 2.1 ★ El importador y sus obligaciones (35) · 2.2 ★ Agente y agencia aduanal (45) · 2.3 ★ La ANAM y el SAT (35) · 2.4 Transportistas y agentes de carga (40) · 2.5 Recintos fiscalizados y maniobristas (35) · 2.6 Bancos y pago electrónico (30) · 2.7 ★ Autoridades reguladoras (40) · 2.8 Aseguradoras, inspectores y verificadores (30). D1. Quiz 15 (25).

**M3. Marco legal — 5 h 25.** 3.1 ★ La pirámide normativa (35) · 3.2 ★ La Ley Aduanera y su reforma 2026 (45) · 3.3 Reglamento y RGCE (40) · 3.4 ★ LIGIE y TIGIE (35) · 3.5 Ley de Comercio Exterior (35) · 3.6 Leyes fiscales (40) · 3.7 Ley de Infraestructura de la Calidad (30) · 3.8 ★ Consultar fuentes oficiales (40). Quiz 15 (25).

**M4. Requisitos para empezar — 6 h 00.** 4.1 ★ RFC, régimen y domicilio (35) · 4.2 ★ e.firma, buzón y opinión de cumplimiento (35) · 4.3 ★ El padrón de importadores (35) · 4.4 ★ Inscripción paso a paso (45) · 4.5 Padrón de sectores específicos (40) · 4.6 Suspensión del padrón (40) · 4.7 ★ Elegir agente aduanal y el encargo conferido (40) · 4.8 Cuándo no se necesita padrón (35) · 4.9 Lista del importador nuevo (30). Quiz 15 (25). **Examen Nivel 1:** 30 preguntas, 45 min, 70 %.

### NIVEL 2 · Clasificar, documentar y calcular
**M5. Clasificación arancelaria — 6 h 20.** 5.1 ★ Qué es la fracción (30) · 5.2 ★ El Sistema Armonizado (40) · 5.3 ★ Fracción de 8 dígitos y NICO, D6 (35) · 5.4 ★ Las 6 Reglas Generales de Interpretación (50) · 5.5 Notas legales y explicativas (40) · 5.6 ★ Clasificar paso a paso (55) · 5.7 ★ Consultar la TIGIE (40) · 5.8 Consulta formal y dictamen (30) · 5.9 Errores de clasificación (35). C10. Quiz 15 (25).

**M6. Documentos — 7 h 40.** 6.1 ★ Mapa de documentos (30) · 6.2 ★ Factura comercial, D8 (45) · 6.3 Lista de empaque (30) · 6.4 ★ Conocimiento de embarque, D9 (45) · 6.5 Guía aérea (30) · 6.6 Carta Porte (40) · 6.7 ★ Prueba de origen (40) · 6.8 ★ Manifestación de Valor Electrónica (45) · 6.9 ★ El pedimento campo por campo, D7 (60) · 6.10 Documentos de regulaciones (35) · 6.11 Expediente y conservación (30). Quiz 20 (30).

**M7. Valor en aduana — 4 h 40.** 7.1 ★ Qué es (35) · 7.2 ★ Valor de transacción (40) · 7.3 ★ Incrementables (45) · 7.4 Lo que no se suma (30) · 7.5 Métodos secundarios (40) · 7.6 Vinculación y precios estimados (35) · 7.7 Tipo de cambio (30). C2. Quiz 15 (25).

**M8. Impuestos y costos — 7 h 45.** 8.1 ★ Todo lo que pagas (35) · 8.2 ★ IGI (40) · 8.3 ★ Aranceles 2026 (40) · 8.4 ★ DTA (35) · 8.5 ★ IVA (45) · 8.6 IEPS (40) · 8.7 Cuotas compensatorias (35) · 8.8 Prevalidación y otros cargos (25) · 8.9 ★ Costos logísticos (45) · 8.10 Honorarios del agente (35) · 8.11 ★ Cálculo completo, D11 (60). S1. Quiz 20 (30).

**M9. Incoterms 2020 — 5 h 25.** 9.1 ★ Qué son (30) · 9.2 ★ Riesgo frente a costo, D10 (35) · 9.3 EXW y FCA (40) · 9.4 CPT y CIP (35) · 9.5 DAP, DPU y DDP (40) · 9.6 ★ Términos marítimos (45) · 9.7 ★ Cuál conviene (40) · 9.8 Incoterms y valor en aduana (35). C3. Quiz 15 (25). **Examen Nivel 2:** 30 preguntas con cálculos (45).

### NIVEL 3 · Logística y despacho
**M10. Transporte internacional — 7 h 00.** 10.1 ★ Elegir el modo (35) · 10.2 ★ Marítimo, D13 (45) · 10.3 Navieras, tarifas y recargos (40) · 10.4 ★ Puertos de México (40) · 10.5 Aéreo (40) · 10.6 ★ Terrestre desde EE. UU. (45) · 10.7 Ferrocarril y multimodal (30) · 10.8 ★ Peso volumétrico, m³ y estiba, C5 (45) · 10.9 Seguro de carga (35) · 10.10 Tiempos de tránsito, D12 (35). D4, D5. Quiz 20 (30).

**M11. El despacho paso a paso — 7 h 35.** 11.1 ★ Llegada, descarga y manifiesto (35) · 11.2 Revisión previa (35) · 11.3 ★ Preparar y validar el pedimento (40) · 11.4 Pago electrónico (30) · 11.5 ★ Modulación y semáforo, D3 (40) · 11.6 ★ Reconocimiento aduanero (45) · 11.7 ★ Incidencias y PAMA (45) · 11.8 Desaduanamiento y salida (30) · 11.9 Rectificar un pedimento (35) · 11.10 Despacho en la frontera terrestre (40) · 11.11 ★ Simulación completa, S2 (50). D2. Quiz 20 (30).

**M12. De la compra a la entrega, por país — 6 h 25.** 12.1 ★ China: ruta, tiempos, costos (60) · 12.2 ★ China: aranceles 2026 y opciones legales (45) · 12.3 ★ EE. UU. por camión (55) · 12.4 ★ EE. UU.: T-MEC en la práctica (40) · 12.5 Canadá (30) · 12.6 Unión Europea (45) · 12.7 Asia (45) · 12.8 Latinoamérica (40). Quiz 15 (25).

**M13. Regímenes aduaneros — 6 h 35.** 13.1 Qué es un régimen (30) · 13.2 ★ Definitiva (35) · 13.3 Temporal (35) · 13.4 IMMEX (45) · 13.5 Depósito fiscal (35) · 13.6 Tránsito (30) · 13.7 Recinto fiscalizado estratégico y otros (30) · 13.8 ★ Mensajería y paquetería (50) · 13.9 Pasajeros y franquicia (35) · 13.10 ★ Compras en plataformas en línea (40). C13. Quiz 20 (30). **Examen Nivel 3** (45).

### NIVEL 4 · Tratados, origen, NOMs y permisos
**M14. Tratados — 6 h 15.** 14.1 ★ Qué es un TLC (35) · 14.2 ★ La red de México, D14 (40) · 14.3 ★ T-MEC (45) · 14.4 La revisión de 2026 (35) · 14.5 Unión Europea (40) · 14.6 CPTPP (40) · 14.7 Alianza del Pacífico, Japón y AELC (35) · 14.8 Centroamérica, Israel, Uruguay, Panamá, ALADI (35) · 14.9 ★ Países sin tratado (45). Quiz 15 (25).

**M15. Reglas de origen — 6 h 25.** 15.1 ★ Qué es el origen (35) · 15.2 Totalmente obtenidas (30) · 15.3 ★ Cambio de clasificación (45) · 15.4 ★ Valor de contenido regional, C12 (50) · 15.5 De minimis, acumulación y tolerancias (35) · 15.6 ★ Certificación T-MEC (45) · 15.7 Pruebas de otros tratados (35) · 15.8 Verificación de origen (35) · 15.9 ★ Ejercicios integrales, D16 (50). Quiz 15 (25).

**M16. Regulaciones no arancelarias — 5 h 00.** 16.1 ★ Qué son (35) · 16.2 Permisos previos de la SE (35) · 16.3 Avisos automáticos (30) · 16.4 Cupos (30) · 16.5 Cuotas compensatorias (40) · 16.6 ★ Cómo saber qué aplica (45) · 16.7 Anexos de las RGCE (30) · 16.8 Dónde se demuestra el cumplimiento (30). Quiz 15 (25).

**M17. NOM — 7 h 05.** 17.1 ★ Qué es una NOM (35) · 17.2 ★ ¿Mi producto lleva NOM?, D15 (45) · 17.3 ★ NOM-050-SCFI (40) · 17.4 ★ NOM-051 (45) · 17.5 NOM-004 y NOM-020 (40) · 17.6 Seguridad eléctrica (40) · 17.7 Eficiencia energética (30) · 17.8 Telecomunicaciones y juguetes (35) · 17.9 ★ Certificados y unidades de verificación (45) · 17.10 Ejercicios (40). Quiz 20 (30).

**M18. Permisos especiales y prohibidas — 6 h 40.** 18.1 Mapa de autoridades (30) · 18.2 ★ COFEPRIS (50) · 18.3 ★ SADER y SENASICA (45) · 18.4 SEMARNAT (40) · 18.5 SEDENA (30) · 18.6 Energía (30) · 18.7 Otras autoridades (30) · 18.8 ★ Mercancías prohibidas (40) · 18.9 Usada y vehículos (45) · 18.10 Muestras (30). Quiz 20 (30). **Examen Nivel 4** (45).

### NIVEL 5 · El negocio de importar
**M19. Qué importar — 5 h 55.** 19.1 Lo que más importa México (40) · 19.2 ★ Buen producto (45) · 19.3 ★ Lo que suele convenir (40) · 19.4 ★ Lo que no conviene (40) · 19.5 Demanda y competencia (45) · 19.6 ★ Validar el margen (45) · 19.7 Marcas y propiedad intelectual (35) · 19.8 Importación piloto (40). Quiz 15 (25).

**M20. Proveedores — 5 h 55.** 20.1 ★ Dónde buscar (40) · 20.2 Fabricante o comercializadora (35) · 20.3 ★ Verificar a la empresa (45) · 20.4 ★ 15 señales de alerta, C16 (40) · 20.5 Muestras (35) · 20.6 ★ Inspección antes del embarque (40) · 20.7 Agentes de compra (30) · 20.8 Proveedores en EE. UU. (35) · 20.9 Relación de largo plazo (30). Quiz 15 (25).

**M21. Negociar, contratar y pagar — 6 h 00.** 21.1 Preparar la negociación (35) · 21.2 ★ Pedido mínimo, precio y plazos (40) · 21.3 ★ Cotización y proforma (35) · 21.4 ★ Contrato internacional (45) · 21.5 ★ Formas de pago (45) · 21.6 Riesgo cambiario (40) · 21.7 Comunicación intercultural (30) · 21.8 Reclamaciones (35) · 21.9 Plantillas (30). Quiz 15 (25).

**M22. Costeo y precio — 5 h 55.** 22.1 ★ Costo puesto en bodega (45) · 22.2 ★ Prorrateo (40) · 22.3 ★ Precio y margen (40) · 22.4 Flujo de efectivo (40) · 22.5 Comparar escenarios (45) · 22.6 Sensibilidad (40) · 22.7 Financiamiento (30) · 22.8 ★ Taller con el simulador (50). Quiz 15 (25).

**M23. Fiscal y contable — 4 h 25.** 23.1 ★ El pedimento como comprobante (35) · 23.2 ★ Acreditar el IVA (40) · 23.3 Deducción e inventario (35) · 23.4 Facturar la venta (30) · 23.5 Contabilidad y conservación (30) · 23.6 Certificación IVA/IEPS y OEA (40) · 23.7 Calendario (30). Quiz 15 (25). **Examen Nivel 5** (45).

### NIVEL 6 · Riesgos, casos y proyecto
**M24. Errores y sanciones — 5 h 55.** 24.1 ★ Los 20 errores (45) · 24.2 ★ Infracciones y multas (45) · 24.3 Datos inexactos (40) · 24.4 Embargo precautorio (35) · 24.5 Cómo defenderse (40) · 24.6 Autocorrección (30) · 24.7 Sobrecostos por errores (35) · 24.8 Errores con el agente (30) · 24.9 ★ Lista antes de embarcar (30). Quiz 15 (25).

**M25. Fraudes y delitos — 7 h 05.** 25.1 ★ Contrabando (45) · 25.2 ★ Subvaluación (45) · 25.3 Triangulación (40) · 25.4 ★ Empresas fantasma, 69-B (45) · 25.5 Prestar padrones (35) · 25.6 ★ Estafas de proveedores (45) · 25.7 Fraudes logísticos (40) · 25.8 Suplantación de correo (35) · 25.9 Mercancía pirata (30) · 25.10 ★ Protocolo antifraude, D17 (35). Quiz 20 (30).

**M26. Casos prácticos — 8 h 40.** 26.1 ★ Licuadoras de China (60) · 26.2 ★ Refacciones de Texas (55) · 26.3 Ropa de China (55) · 26.4 Cosméticos de Corea (55) · 26.5 Aceite de oliva de España (55) · 26.6 ★ Paquetería o formal (50) · 26.7 Maquinaria usada de Alemania (50) · 26.8 Semillas y plantas (45) · 26.9 Error de clasificación (50) · 26.10 ★ Estafa detectada (45).

Caso 26.1 (estimado): 36,000 USD FOB + 2,615.50 USD flete y seguro = 38,615.50 USD × 18.50 = $714,386.75; IGI 20 % (ficticio) $142,877.35; DTA $5,715.09; IVA $138,076.67; prevalidación $350; total $287,019.11. Caso 26.2: $157,250; IGI 0 % T-MEC; IVA $25,160.

**M27. Proyecto final — 5 h 00.** 27.1 Presentación y rúbrica (20) · 27.2 ★ Producto y proveedor (60) · 27.3 ★ Clasificación y regulaciones (60) · 27.4 Logística e Incoterm (50) · 27.5 ★ Costeo y precio (60) · 27.6 Presentación y siguientes pasos (50). **Examen final:** 50 preguntas, 90 min, 75 %.

## 4. Herramientas
- **S1** Simulador de costo de importación (hasta 3 escenarios). **S2** Simulador de despacho.
- C2 Valor en aduana · C3 Incoterms · C4 Modo de transporte · C5 m³ y contenedor · C6 DTA · C7 Tipo de cambio · C8 Margen y precio · C9 Pedido mínimo · C10 Clasificador didáctico · C11 Almacenaje y demoras · C12 Contenido regional · C13 Paquetería o formal · C14 Tiempo total · C15 Lista de documentos · C16 Verificador de proveedor.
- Diagramas D1–D18 (actores, despacho, semáforo, rutas marítimas, corredores terrestres, fracción, pedimento, factura, BL, Incoterms, cascada de impuestos, línea de tiempo, contenedores, tratados, NOM, origen, antifraude, aduanas). Documentos con marca «EJEMPLO FICTICIO – SIN VALOR OFICIAL».
- Glosario (≈ 250), fuentes oficiales, «Qué cambió en 2025–2026», «Datos que debes verificar», preguntas frecuentes (≈ 40), plantillas.

## 5. Evaluaciones
Mini-quiz de 5 por lección; quiz de módulo de 15–20 al azar (70 %); 5 exámenes de nivel de 30; examen final de 50 (75 %); proyecto con rúbrica de 6 criterios; certificados por nivel y del curso; 15 insignias.

## 6. Funciones de la web
HTML, CSS y JS sin frameworks ni CDN. Buscador sin acentos, con sinónimos y tolerancia a un error, tecla `/`. Progreso en `localStorage` (`importaciones-mx-progreso-v1`) con exportar, importar y reiniciar. Responsivo (600/960 px), modo claro y oscuro sin destello, accesible, textos de interfaz en `datos/interfaz.js`.

## 7. Archivos
```
sitios/importaciones-mexico/
├── index.html · estilos.css · icono.svg · LEEME.md
├── js/ app.js · progreso.js · buscador.js · quizzes.js · simulador.js · calculadoras.js · diagramas.js
├── datos/ interfaz.js · curso.js · tasas.js · fuentes.js · modulo-00.js … modulo-27.js · casos.js · glosario.js · preguntas-frecuentes.js · examenes.js
└── pruebas/ pruebas-calculos.js · pruebas-datos.js · revisar-idioma.js · pruebas-navegador.js
```

## 8. Pruebas
1. Cálculos (incluye casos 26.1 y 26.2). 2. Datos (243 lecciones, 5 preguntas por mini-quiz, 173 h 40, «⚠️ Verifica» con fuente, enlaces). 3. Idioma (lista cerrada de siglas). 4. Navegador con Playwright (390×844 y 1366×768, sin desplazamiento horizontal, tema, progreso, buscador, quizzes, simulador).

## 9. Fases
1. Base, tasas, fuentes, M0, S1, diagramas, pruebas. 2. Nivel 1. 3. Nivel 2. 4. Nivel 3. 5. Nivel 4. 6. Nivel 5. 7. Nivel 6, exámenes, glosario, extras. 8. Pruebas completas, `LEEME.md`, push. Un commit por fase.

## 10. Fuentes oficiales principales
ANAM (anam.gob.mx) · SAT: RGCE 2026 y anexos, Padrón de importadores, Anexo 10 · Ley Aduanera y Reglamento (diputados.gob.mx) · DOF y SIDOF · Secretaría de Economía (red de tratados, SNICE, SIAVI, Catálogo Mexicano de Normas) · texto del T-MEC · resumen del Acuerdo Global Modernizado (gob.mx) · SCJN AR 199/2025 · COFEPRIS, SENASICA, SEMARNAT · VUCEM/VUTCE · lista 69-B del SAT · Banco de México · Data México · ICC (Incoterms 2020). Fuentes secundarias consultadas (EY, PwC, KPMG, Crowe, IDC, Holland & Knight, Joffroy, Trade Law College, COMCE, medios) solo para orientar; en el sitio se marcan «verificar».
