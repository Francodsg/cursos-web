# Cómo se hacen las importaciones a México (sitio 11)

Curso web en español, estático (HTML, CSS y JavaScript sin dependencias). Abre `index.html` con doble clic: funciona sin servidor ni internet.

- Plan aprobado: `planes/plan-7-importaciones-mexico.md`.
- Estructura: `datos/curso.js` (niveles, módulos y lecciones), `datos/modulo-XX.js` (texto de las lecciones con secciones `@sit`, `@obj`, `@exp`, `@legal`, `@verif`, `@ej`, `@prac`, `@err`, `@act`, `@sol`, `@quiz`, `@res`, `@glos`), `datos/tasas.js` (todas las cifras que cambian, con fuente, estado y fecha de revisión).
- Para actualizar una tasa (por ejemplo, la prevalidación o el DTA de cuota fija), cambia solo `datos/tasas.js`.

## Pruebas (desde esta carpeta)
```
node pruebas/pruebas-calculos.js
node pruebas/pruebas-datos.js
node pruebas/revisar-idioma.js
node pruebas/pruebas-navegador.js
```
