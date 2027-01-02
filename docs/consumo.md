# Consumo de Revisor y QA por tarea

Fecha | Tarea | Revisor (veces, resultado) | QA (veces, resultado) | Defectos encontrados
---|---|---|---|---
2027-01-01 | F4.14 — Retiro de tiendas en línea y reescritura de proyectos (modulo/seo) | 1, APROBADO | 1, PASA | Revisor: 1 menor ("millones de registros" vs. "millones de filas" en hechos-verificados.md, no bloqueante). QA: ninguno.
2027-01-01 | F4.14 — Integración en develop (PR #1 fusionado) | — | 2 (1 FALLA, 1 PASA tras corrección) | QA de integración: `TypeError` en consola en páginas sin formulario de contacto (`contact-form.js`), defecto preexistente expuesto por la fusión, no introducido por ella. Corregido (commit `ad7134b`) y reverificado.
2027-01-02 | F7 — Auditoría de calidad (modulo/calidad, PR #3) | 1, APROBADO | 1, PASA | Ninguno.
2027-01-02 | F8 — Preparación para el panel (modulo/panel-prep, PR #4) | 1, APROBADO | 0 (solo documentación, sin QA por regla del proyecto) | Ninguno.
2027-01-02 | F6 — Preparación de despliegue, sin publicar (modulo/despliegue, PR #5) | 1, APROBADO | 0 (config declarativa, sin servidor real para probarla) | Ninguno.
