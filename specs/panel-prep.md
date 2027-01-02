# FASE 8 — Preparación para el panel (modulo/panel-prep)

## F8.1 — `docs/panel.md`

**Orden del usuario (CLAUDE.md, FASE 8):** "Documentar en `docs/panel.md` cómo se enlazará el
panel: URL, cookies compartidas del dominio `.sebastiandev.pro`, CORS y qué datos de este sitio
saldrían de la API." y "Este proyecto no contiene código del panel."

**Intención de negocio:** dejar por escrito, antes de construir el panel (otro repositorio,
React + Vite, `panel.sebastiandev.pro`), cómo se conectará con este sitio y con la API, para no
tener que rediseñar nada de este repositorio cuando llegue ese momento.

**Alcance real:** documentación únicamente. Ningún código del panel vive aquí. Cubre:
arquitectura de los tres dominios, cómo compartirían cookies de sesión bajo `.sebastiandev.pro`,
reglas de CORS que la API tendría que añadir para `panel.sebastiandev.pro` (sin tocar el otro
repositorio), y qué datos de este sitio público son relevantes para el panel (ninguno hoy: el
panel gestionará sus propios datos vía la API; este sitio es de solo lectura y no tiene backend
propio).

**Decisión por falta de especificación:** el panel no existe todavía, así que no hay un mecanismo
de autenticación real que documentar. Documento el patrón estándar (cookie `HttpOnly`, `Secure`,
`SameSite=Lax`, dominio `.sebastiandev.pro`) como referencia para cuando se construya, dejando
explícito que es una recomendación, no una decisión ya tomada — la decisión real de autenticación
le corresponde a la sesión que construya el panel y la API.

**Criterio de aceptación:** `docs/panel.md` existe, cubre los 4 puntos pedidos, y dice
explícitamente que no hay código del panel en este repositorio.

**Verificación:** lectura del documento contra los 4 puntos del criterio.

## F8.2 — Datos de FASE 2 listos para sustituirse por la API

**Orden del usuario (CLAUDE.md, FASE 8):** "Dejar los datos de la FASE 2 en un formato que pueda
sustituirse por llamadas a la API sin tocar los componentes."

**Alcance real:** verificar (no construir) que `src/data/*.ts` ya cumple esto: cada archivo
exporta constantes tipadas que los componentes importan por nombre, sin mezclar la obtención del
dato con el marcado. Sustituir el contenido interno de un archivo de datos por un `fetch` a la API
no requeriría tocar ningún componente, porque la forma exportada (el tipo) no cambiaría.

**Decisión por falta de especificación:** ninguna — es el patrón que ya existe desde la FASE 2,
documentado aquí, no un cambio de código.

**Criterio de aceptación:** cada archivo de `src/data/` exporta datos tipados por nombre, sin
lógica de UI; los componentes no acceden a datos "en línea".

**Verificación:** lectura de `src/data/*.ts` y de sus importadores (`Grep` de cada exportación).
