# FASE 0 — Módulo base

Desglose SDD de la orden del usuario (Telegram, 2026-12-29) para arrancar el proyecto.
IDs con prefijo `F0.`.

## F0.1 — Orden de trabajo global

**Intención:** completar fases 0–4 (cimientos → migración → contenido → mejoras → SEO) y
despliegue/calidad antes de tocar la FASE 5 (contacto real con la API). Mientras tanto el
formulario sigue usando `mailto:` tal como está en `template-ux`.
**Criterio de aceptación:** `plan-implementacion.md` refleja este orden y dice explícitamente
que la FASE 5 espera confirmación del usuario antes de empezar.
**Alcance:** solo planificación; no se adelanta ninguna fase futura.
**Verificación:** lectura de `plan-implementacion.md`.

## F0.2 — Ramas `develop` y `modulo/base`

**Intención:** tener la estructura de ramas de `MODULOS.md` lista para trabajar.
**Criterio de aceptación:** existen `develop` (desde `main`) y `modulo/base` (desde `develop`);
rama activa de trabajo es `modulo/base`.
**Verificación:** `git branch -vv`.

## F0.3 — Astro inicializado en la raíz

**Intención:** motor de compilación del sitio, salida estática, sin mezclarse con `template-ux/`.
**Criterio de aceptación:** `package.json` en la raíz, `astro.config.mjs` con `output: 'static'`,
`npm run build` genera `dist/` sin errores.
**Decisión por falta de especificación:** plantilla inicial `minimal` de `create-astro` (sin
contenido de ejemplo que haya que borrar después); TypeScript en modo `strict` porque es el que
Astro recomienda y no añade dependencias extra. Node objetivo: 22 LTS como pide `CLAUDE.md`
(entorno real tiene Node 24, compatible con el rango soportado por Astro 5).
**Verificación:** `npm run build` y `npm run dev` arrancan sin error; versión de Astro y
compatibilidad con Node 22 confirmadas contra el registro de npm antes de instalar.

## F0.4 — Estructura de carpetas

**Intención:** dejar el árbol que pide `CLAUDE.md` para las fases siguientes.
**Criterio de aceptación:** existen `src/pages`, `src/layouts`, `src/components`, `src/styles`,
`src/scripts`, `public/`, `docs/`, `specs/` (ya creada), cada una con al menos un archivo real
(no carpetas vacías sin rastrear por git).
**Verificación:** listado de archivos.

## F0.5 — `.gitignore` revisado

**Intención:** que `template-ux/` se mantenga versionado como referencia (no desplegado, pero sí
en git) y que las carpetas generadas por Astro/Node queden ignoradas.
**Decisión por falta de especificación:** la línea `./template-ux` bajo `#Folder` no coincide con
ningún patrón válido de `.gitignore` (no ignora nada) y contradice la regla de `CLAUDE.md` de
conservar `template-ux/` en el repositorio; se elimina esa línea suelta y se deja el resto del
archivo (reglas genéricas de Node/Astro/Vite ya correctas).
**Criterio de aceptación:** `template-ux/` queda rastreado por git; `dist/`, `node_modules/`,
`.astro/` quedan ignorados.
**Verificación:** `git status` y `git check-ignore`.

## F0.6 — `README.md`

**Intención:** instrucciones de instalación, comandos y despliegue para quien abra el repo.
**Criterio de aceptación:** cubre requisitos (Node 22 LTS), instalación (`npm install`), los
cuatro scripts (`dev`, `build`, `preview`, `check`), estructura de carpetas y una nota de que el
despliegue se documentará en `DEPLOY.md` (FASE 6, aún no existe).
**Verificación:** lectura del archivo.

## F0.7 — Scripts `dev`, `build`, `preview`, `check`

**Intención:** comandos estándar de verificación y desarrollo.
**Criterio de aceptación:** los cuatro scripts existen en `package.json` y se ejecutan sin error
(`check` usa `astro check`).
**Verificación:** ejecución de cada script.

## F0.8 — `plan-implementacion.md` y `project-map.md`

**Intención:** plan completo por fases con IDs estables y mapa de estado para retomar el trabajo
entre sesiones.
**Criterio de aceptación:** `plan-implementacion.md` tiene las 9 fases (0–8) con tareas e IDs
`F{fase}.{tarea}`; `project-map.md` espeja esas fases con casillas `[ ]`/`[x]` y marca F0 como
hecha solo tras verificar cada punto.
**Verificación:** lectura cruzada con `CLAUDE.md` y `MODULOS.md`.

## F0.9 — `docs/integraciones/api.md`

**Intención:** copia local de la documentación de la API para no depender de leer el otro
repositorio en cada sesión futura.
**Criterio de aceptación:** copia fiel de `API.md` e `INTEGRACION-AGENTES.md` de
`api-sebastian-dev`. Estos documentos describen hoy solo `/v1/festivos`, `/v1/salud` y
`/v1/openapi.json` (API de festivos de Colombia, pública y sin autenticación); **no existe aún
ningún endpoint `/v1/contacto`** — coincide con lo que dice `CLAUDE.md` (ese contrato se
especificará en la FASE 5, en `docs/integraciones/pendiente-api.md`, aún no creado).
**Verificación:** diff contra el origen.

## F0.10 — Primer commit

**Intención:** dejar en git el estado base completo, incluyendo los archivos ya presentes sin
trackear (`CLAUDE.md`, `MODULOS.md`, `.gitignore`, `template-ux/`).
**Criterio de aceptación:** un commit en `modulo/base` que incluye todo lo anterior; working tree
limpio después.
**Verificación:** `git status --short` vacío, `git log` muestra el commit.

## Fuera de alcance de F0

No se toca ninguna fase 1–8 (código de componentes, contenido, SEO, formulario real). No se hace
push a ningún remoto sin que el usuario lo pida explícitamente más allá de lo ya autorizado en
`CLAUDE.md` (push normal a rama de módulo y a `develop`).
