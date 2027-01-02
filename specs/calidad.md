# FASE 7 — Módulo calidad

Desglose SDD de la orden del usuario (Telegram, 2027-01-02, msg 514): "FASE 7 (calidad)" según
`CLAUDE.md`. Rama `modulo/calidad`, creada desde `develop` (commit `9e921d9`, que ya incluye
FASE 0-4; FASE 2 con correo/redes reales queda en `modulo/contenido`, pendiente de aprobación
aparte — esta auditoría corre sobre el estado de `develop` sin esa tarea aún fusionada).

## F7.1 — Comprobaciones automáticas

**Intención (CLAUDE.md):** `astro check`, compilación sin avisos, enlaces rotos, validación de HTML.
**Verificación:**
- `astro check`: 0 errores, 0 advertencias propias (6 *hints* y advertencias de `z` deprecated en
  `content.config.ts` son de Astro/Zod, preexistentes, fuera de alcance de esta tarea).
- `npm run build`: 7 páginas, sin avisos nuevos (el aviso "collection blog vacía" es esperado,
  F4.8 deja el blog sin artículos a propósito).
- Enlaces rotos: script propio que recorre los 7 HTML generados, extrae todos los `href` internos
  y anclas `#id`, y confirma que el destino y el ancla existen — 131 enlaces revisados, 0 rotos.
- Validación de HTML: `npx html-validate` sobre los 7 HTML generados.
  - 3 hallazgos reales corregidos (ver F7.2): `no-implicit-button-type` (botón de menú sin `type`)
    y `aria-label-misuse` ×2 (`div.skills` y `div.hero-art` con `aria-label` sin rol ARIA que lo
    soporte).
  - `no-inline-style` (8 ocurrencias, todas `style="color:var(--purple)"` en un `<span>` para
    colorear un carácter, patrón ya establecido desde FASE 1 en varios componentes): HTML5 válido,
    es una preferencia de estilo del linter, no un error de validez. Corregirlo implicaría tocar
    el mismo patrón en múltiples componentes no relacionados con esta tarea (fuera de alcance,
    sin beneficio real — YAGNI). Se deja documentado, no se corrige.

## F7.2 — Accesibilidad (Lighthouse/axe) ≥ 95

**Estado medido antes de corregir (home, móvil):** Accesibilidad 94/100, 3 auditorías fallidas:
`heading-order` (`About.astro` usaba `<h3>` justo después del `<h1>` del Hero, sin `<h2>`
intermedio), `label-content-name-mismatch` (`aria-label` del logo no incluía el texto visible) y
`target-size` (`.footer-links a` con solo 14px de alto, bajo el mínimo de 24px).
**Corrección:**
- `About.astro`/`about.css`: el encabezado de "Sobre mí" pasa de `h3` a `h2` (mismo nivel que
  Servicios/Proyectos/Contacto); selector CSS actualizado para no cambiar el estilo visual.
- `footer.css`: `.footer-links a` gana `padding: 1.6rem 0; margin: -1.6rem 0` (mismo patrón ya
  usado en `.back-top`), llevando el alto del objetivo táctil a 46px — cumple el mínimo de 44px
  que ya exige `CLAUDE.md` FASE 3, sin cambiar el alto visual del pie.
- `Header.astro`: `aria-label` del logo corregido a "Sebastian Jiménez, inicio" (con tilde, antes
  decía "Jimenez" sin tilde).
**Decisión por falta de especificación:** `label-content-name-mismatch` sigue fallando tras la
corrección (peso 0 en la puntuación de Lighthouse, no baja el 100/100) porque el texto visible
real del logo, tal como lo compila Astro sin espacio entre los dos `<span>` ("SJSEBASTIAN
JIMÉNEZ."), no es un string pronunciable razonable para un `aria-label`. La alternativa que sí
pasaría la regla al pie de la letra ("SJSEBASTIAN JIMÉNEZ. inicio") se probó y se descartó: un
lector de pantalla la leería como una palabra pegada sin sentido, peor para el usuario real que el
hallazgo automatizado que corrige. Se prioriza una etiqueta legible y correcta en la práctica
(criterio real de accesibilidad) sobre pasar un lint de substring exacto de peso 0. Reportado como
hallazgo aceptado, no como pendiente.
**Verificación posterior:** Lighthouse (Chrome DevTools MCP, vía axe-core) en inicio y
`/servicios/sitios-web/`, móvil y escritorio: Accesibilidad 100/100, Buenas prácticas 100/100,
SEO 100/100, Exploración agéntica 100/100, 52 auditorías pasadas / 1 fallida (la aceptada arriba).
0 errores/avisos de consola.

## F7.3 — Desbordes 360/390/768/1280 px

**Verificación:** `document.documentElement.clientWidth === scrollWidth` en las 4 anchuras
(Chrome DevTools MCP, emulación de viewport) sobre el inicio: 360×360, 390×390, 768×768,
1280×1265 (1265 = 1280 − 15px de scrollbar, normal) — sin desborde en ninguna.
**No verificado en esta tarea:** movimiento reducido (`prefers-reduced-motion`) — no se tocó
ningún script de animación ni CSS de movimiento; ya se verificó en FASE 3 (`specs/mejoras-diseno.md`)
y esta tarea no cambia esa superficie, así que no se repite.

## F7.4 — Core Web Vitals

**Verificación:** traza de rendimiento (Chrome DevTools MCP) sobre el inicio en local, sin
limitación de red/CPU: LCP 313ms, CLS 0.00. Coherente con la medición de FASE 4 (F4.5, LCP
~1.8-2.3s con condiciones más realistas) — sin regresión por los cambios de esta tarea (solo texto
y atributos ARIA, nada que afecte al elemento LCP ni al layout).

## F7.5 — `npm audit`

**Verificación:** `npm audit --audit-level=high`: 5 vulnerabilidades (3 moderadas, 2 altas), todas
en la cadena transitiva `astro`→`svgo`/`domutils`, ya registradas en `SECURITY-BACKLOG.md` desde
2026-12-29 (requieren degradar Astro a 5.15.9, cambio incompatible que contradice "última versión
estable" de `CLAUDE.md`; pendiente de parche del mantenedor o autorización explícita). Ninguna
nueva. `semgrep --config=auto` sobre los archivos tocados en esta tarea: 0 hallazgos.

## Fuera de alcance de F7

No se toca el texto visible, el diseño ni las animaciones de ninguna sección: los cambios son
semánticos (nivel de encabezado, `role`, `type`, `aria-label`) y de CSS no visual (alto de
objetivo táctil vía margen negativo, igual que el patrón ya existente). `no-inline-style` de
`html-validate` se deja para una tarea aparte si el usuario decide unificarlo (no es un error de
validez HTML, es preferencia de estilo).
