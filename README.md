# Pixveralia — Creative Quality Assurance
MVP local para revisar materiales gráficos contra un brief y una referencia aprobada.
## Inicio
Node.js 20.19+ o 22.12+ recomendado. Ejecuta `npm install`, `npm run dev`. Para producción: `npm run build`. Pruebas de lógica: `npm test`.
## Funciones
Proyectos, revisiones, filtros, carga PNG/JPG, dimensiones en píxeles, comparación lado a lado y superposición, checklist por categoría, hallazgos, aprobación, reportes TXT e IndexedDB. Los datos son locales al navegador. No hay cuentas, servidor, colaboración ni copias de seguridad. No se valida CMYK, DPI de impresión ni separaciones. No se detectan diferencias automáticamente. No hay edición de proyectos ni carga de nuevas versiones sobre una revisión existente; crea una revisión nueva. Inter usa fallback si no está instalada. Las plantillas son predefinidas. La interfaz es una adaptación del concepto, no una reproducción exacta. No incluye pruebas E2E ni pruebas de componentes; ver docs/QA.md. No se ha validado compilación ni navegador en este entorno.
## Percruit
Problema: revisión gráfica dispersa. Solución: centralizar especificaciones, comparación y hallazgos. Herramientas: React, Vite, CSS, IndexedDB, Node test. Resultados esperados: trazabilidad y menor riesgo de omisiones; no se han medido mejoras. Publicar en GitHub y Vercel tras validar localmente.
