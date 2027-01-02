# Consumo de Revisor y QA por tarea

Fecha | Tarea | Revisor (veces, resultado) | QA (veces, resultado) | Defectos encontrados
---|---|---|---|---
2027-01-01 | F4.14 — Retiro de tiendas en línea y reescritura de proyectos (modulo/seo) | 1, APROBADO | 1, PASA | Revisor: 1 menor ("millones de registros" vs. "millones de filas" en hechos-verificados.md, no bloqueante). QA: ninguno.
2027-01-01 | F4.14 — Integración en develop (PR #1 fusionado) | — | 2 (1 FALLA, 1 PASA tras corrección) | QA de integración: `TypeError` en consola en páginas sin formulario de contacto (`contact-form.js`), defecto preexistente expuesto por la fusión, no introducido por ella. Corregido (commit `ad7134b`) y reverificado.
2027-01-02 | F2.2 — Correo, GitHub y LinkedIn reales (modulo/contenido, PR #2) | 1, APROBADO | 1, PASA | Ninguno. QA no midió visualmente 390/1280 (solo CSS), riesgo bajo.
2027-01-02 | F7 — Auditoría de calidad (modulo/calidad, PR #3) | 1, APROBADO | 1, PASA | Ninguno.
2027-01-02 | F2.2.1 — Rechazo de PR #2 por el usuario: correo placeholder (causa real: dist compartido sobrescrito, no código) y reubicación de GitHub/LinkedIn del formulario a Proyectos (modulo/contenido) | 1, APROBADO | 1, PASA | Ninguno. QA verificó 390/1280px con emulación real (no solo CSS) esta vez, en worktree aislado para evitar repetir la causa del rechazo anterior.
