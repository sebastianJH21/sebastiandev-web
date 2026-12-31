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

- [x] F1.1 Layout base (`BaseLayout.astro`) — lectura cruzada con `template-ux`, `astro check`.
- [x] F1.2 Componente cabecera/navegación (`Header.astro`).
- [x] F1.3 Componente Hero (`Hero.astro`).
- [x] F1.4 Componente Sobre mí (`About.astro`).
- [x] F1.5 Componente Servicios (`Services.astro`).
- [x] F1.6 Componente Proyectos (`Projects.astro`).
- [x] F1.7 Componente Proceso (`Process.astro`).
- [x] F1.8 Componente Contacto (`Contact.astro`, formulario con `mailto:`).
- [x] F1.9 Componente pie (`Footer.astro`).
- [x] F1.10 `tokens.css` + `global.css` + CSS por componente (`src/styles/components/*.css`).
- [x] F1.11 Scripts nativos en `src/scripts/` (6 módulos, importados desde `BaseLayout.astro`).
- [x] F1.12 Verificación de paridad visual en 390 y 1280 px — coincidencia exacta salvo
  diferencias explicadas por animaciones CSS en curso (ver `specs/migracion.md`).

**FASE 1 cerrada y fusionada en `develop`** (autorizado por el usuario, commit `b3160db`).

## FASE 2 — Datos y contenido (`modulo/contenido`)

- [x] F2.1 Archivos de datos (`src/data/services.ts`, `process.ts`, `projects.ts`, `site.ts`);
  `Services.astro`, `Process.astro`, `Projects.astro`, `Contact.astro`, `Footer.astro` y
  `contact-form.js` leen de ahí — `astro check` (0 errores), `npm run build`, conteos de nodos en
  `dist/index.html` y en navegador (Chrome DevTools) iguales a FASE 1.
- [~] F2.2 Correo real y enlaces a redes — **pendiente del usuario** (ver "Pendientes del
  usuario"). Marcador `TU_CORREO@DOMINIO.COM` centralizado en `src/data/site.ts`; `social: []`
  (footer no muestra nada, igual que `template-ux`).
- [~] F2.3 Proyectos: enlaces y capturas — **resuelto para los 3 proyectos actuales** (confirmado
  por el usuario 2026-12-30): "PsicoCMS" renombrado a **AgenderCMS** (producto propio, sin enlace
  por no estar publicado aún); "Dashboard de visitas" y "ColmedStatus" son proyectos de la empresa
  donde trabaja el usuario y nunca llevan enlace — cuando entregue material, solo será imagen.
  `enlace: null` en los 3, CTA apunta a `#contacto` igual que antes.
- [x] F2.4 Estado vacío por sección (`Services`, `Process`, `Projects` con clase `.muted`
  existente si el arreglo de datos está vacío).

**FASE 2 cerrada y fusionada en `develop`** (autorizado por el usuario 2026-12-30).

## FASE 3 — Mejoras del diseño (`modulo/mejoras-diseno`)

- [~] Estado medido de los 8 puntos registrado en `specs/mejoras-diseno.md`; ningún cambio de
  código aplicado todavía. Esperando que el usuario responda las preguntas de apariencia antes de
  implementar (F3.1 color de error, F3.3 patrón de ruido, F3.4 contraste/tamaño del botón de
  menú, F3.5 estilo del indicador activo, F3.8 recorte del Hero).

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

- Correo de contacto real (reemplaza el marcador `TU_CORREO@DOMINIO.COM` en `src/data/site.ts`).
- Redes sociales a mostrar (LinkedIn/GitHub/otras), si el usuario quiere incluirlas.
- Enlace de AgenderCMS cuando el proyecto esté publicado (`src/data/projects.ts`).
- Imágenes de los proyectos de empresa (Dashboard de visitas, ColmedStatus) — nunca enlace, solo
  imagen cuando el usuario la entregue.

**Regla de despliegue (confirmada 2026-12-30):** no se despliega a producción (FASE 6) mientras
el correo de contacto siga siendo el marcador `TU_CORREO@DOMINIO.COM`. Si se llega a ese punto sin
el correo real, avisar al usuario antes de continuar.

## Decisiones por falta de especificación (registro)

- F0: línea `./template-ux` del `.gitignore` eliminada por ser un patrón inválido que
  contradecía la regla de conservar `template-ux/` versionado (detalle en `specs/base.md`,
  F0.5).
- F0: plantilla `minimal` de `create-astro`, TypeScript `strict`, sin `AGENTS.md` del scaffold
  (ya existe `CLAUDE.md` con ese rol) (detalle en `specs/base.md`, F0.3).
