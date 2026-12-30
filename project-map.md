# Mapa del proyecto — sebastiandev-web

Estado real de cada tarea. `[x]` solo cuando está implementada **y** verificada con evidencia
(ver `specs/<dominio>.md`). Gana el código si este archivo y el código no coinciden.

## FASE 0 — Cimientos (`modulo/base`)

- [x] F0.1 Ramas `develop` y `modulo/base` — `git branch -vv`.
- [x] F0.2 Astro inicializado, salida estática (`astro.config.mjs` → `output: 'static'`).
- [x] F0.3 Estructura de carpetas completa.
- [x] F0.4 `.gitignore` revisado (línea rota de `template-ux` eliminada).
- [x] F0.5 `README.md`.
- [x] F0.6 Scripts `dev`, `build`, `preview`, `check`.
- [x] F0.7 `docs/integraciones/api.md`.
- [x] F0.8 `plan-implementacion.md` y `project-map.md`.
- [x] F0.9 Primer commit (`261ce55`, rama `modulo/base`, pusheada a `origin`).

**FASE 0 cerrada.** Pendiente: confirmación del usuario para fusionar en `develop` y para pasar
a la FASE 1.

## FASE 1 — Migración con paridad visual (`modulo/migracion`)

- [ ] F1.1 … F1.12 — no iniciada. Espera confirmación del usuario tras FASE 0.

## FASE 2 — Datos y contenido (`modulo/contenido`)

- [ ] No iniciada.

## FASE 3 — Mejoras del diseño (`modulo/mejoras-diseno`)

- [ ] No iniciada.

## FASE 4 — SEO (`modulo/seo`)

- [ ] No iniciada.

## FASE 5 — Formulario de contacto funcionando (`modulo/contacto-api`)

- [ ] BLOQUEADA. No empieza hasta indicación explícita del usuario, aunque las fases 0-4, 6 y 7
  ya estén en producción con el formulario usando `mailto:`.

## FASE 6 — Despliegue en Hostinger (`modulo/despliegue`)

- [ ] No iniciada.

## FASE 7 — Calidad y producción (`modulo/calidad`)

- [ ] No iniciada.

## FASE 8 — Preparación para el panel (`modulo/panel-prep`)

- [ ] No iniciada.

## Pendientes del usuario

(ninguno por ahora)

## Decisiones por falta de especificación (registro)

- F0: línea `./template-ux` del `.gitignore` eliminada por ser un patrón inválido que
  contradecía la regla de conservar `template-ux/` versionado (detalle en `specs/base.md`,
  F0.5).
- F0: plantilla `minimal` de `create-astro`, TypeScript `strict`, sin `AGENTS.md` del scaffold
  (ya existe `CLAUDE.md` con ese rol) (detalle en `specs/base.md`, F0.3).
