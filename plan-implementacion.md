# Plan de implementación — sebastiandev-web

IDs estables `F{fase}.{tarea}`. Cada fase tiene su propia rama `modulo/<dominio>` (ver
`MODULOS.md`) y se fusiona en `develop` solo tras confirmación del usuario. `main` es
producción y solo la fusiona el usuario.

**Orden de trabajo (confirmado 2026-12-29):** completar FASE 0 → 1 → 2 → 3 → 4 → 6 (despliegue)
→ 7 (calidad) → 8 (panel) con el formulario de contacto usando `mailto:` (como en
`template-ux`) todo ese tiempo. **La FASE 5 (contacto real con la API) no empieza hasta que el
usuario lo indique explícitamente**, sin importar que las demás fases ya estén en producción.

## FASE 0 — Cimientos (`modulo/base`)

- F0.1 Ramas `develop` y `modulo/base`.
- F0.2 Astro inicializado en la raíz, salida estática.
- F0.3 Estructura de carpetas (`src/pages`, `layouts`, `components`, `styles`, `scripts`,
  `public/`, `docs/`, `specs/`).
- F0.4 `.gitignore` revisado.
- F0.5 `README.md`.
- F0.6 Scripts `dev`, `build`, `preview`, `check`.
- F0.7 `docs/integraciones/api.md` (copia de la documentación de la API).
- F0.8 `plan-implementacion.md` y `project-map.md` (este plan).
- F0.9 Primer commit con `CLAUDE.md`, `MODULOS.md` y todo lo anterior.

**Criterio de aceptación de la fase:** `npm run build`, `npm run dev` y `npm run check` corren
sin error; estructura completa; working tree limpio tras el commit.

## FASE 1 — Migración con paridad visual (`modulo/migracion`)

- F1.1 Layout base (`<head>`, landmarks) a partir de `template-ux/index.html`.
- F1.2 Componente cabecera/navegación.
- F1.3 Componente Hero.
- F1.4 Componente Sobre mí.
- F1.5 Componente Servicios.
- F1.6 Componente Proyectos.
- F1.7 Componente Proceso.
- F1.8 Componente Contacto (formulario con `mailto:`, igual que `template-ux`).
- F1.9 Componente pie.
- F1.10 `tokens.css` + `global.css` + CSS por componente.
- F1.11 Scripts nativos en `src/scripts/` (aparición progresiva, cursor/puntero, menú móvil,
  desplazamiento suave, envío del formulario).
- F1.12 Verificación de paridad visual en 390 y 1280 px (medidas con `getBoundingClientRect` y
  estilos computados, sin capturas).

**Criterio de aceptación:** mismas medidas, colores y tipografías que `template-ux/index.html`
en ambos anchos; todas las animaciones y `prefers-reduced-motion` conservados.

## FASE 2 — Datos y contenido (`modulo/contenido`)

- F2.1 Archivos de datos (`src/data/*`) para servicios, proyectos, proceso y textos.
- F2.2 Correo real y enlaces a redes (pendiente de que el usuario los entregue).
- F2.3 Proyectos: enlaces/capturas solo con autorización explícita.
- F2.4 Estado vacío por sección sin datos.

## FASE 3 — Mejoras del diseño (`modulo/mejoras-diseno`)

Los 8 puntos acordados en `CLAUDE.md` (formulario preparado para la API, fuentes alojadas,
fondo de ruido ligero, accesibilidad, navegación, tarjetas de proyecto, rendimiento, móvil).
Cada punto con medición antes/después y confirmación del usuario si cambia la apariencia más
allá de lo descrito.

- F3.1 Estados enviando/éxito/error del formulario (diseño únicamente; el envío real sigue
  pendiente de la FASE 5).
- F3.2 Fuentes Manrope/DM Mono alojadas localmente.
- F3.3 Fondo de ruido ligero.
- F3.4 Accesibilidad (saltar al contenido, foco, contraste AA, errores asociados a campos,
  objetivos táctiles ≥44px).
- F3.5 Navegación (estado activo, menú móvil accesible).
- F3.6 Tarjetas de proyecto (enlace, tecnologías, imagen optimizada).
- F3.7 Rendimiento (imágenes modernas, carga diferida).
- F3.8 Móvil (360/390 px sin desbordes).

## FASE 4 — SEO (`modulo/seo`)

- F4.1 Estrategia en `docs/seo.md` (público, intención de búsqueda, palabras clave).
- F4.2 Metadatos únicos por página, Open Graph, Twitter Card.
- F4.3 JSON-LD (`Person`, `ProfessionalService`, `WebSite`, `BreadcrumbList`, `FAQPage` si aplica).
- F4.4 `sitemap.xml`, `robots.txt`, 404 propia.
- F4.5 Core Web Vitals en verde (Lighthouse móvil).
- F4.6 Páginas de servicio (lista propuesta, pendiente de aprobación).
- F4.7 Páginas de casos de estudio (con autorización de contenido).
- F4.8 Estructura de blog/recursos (sin artículos de relleno).
- F4.9 Verificación Search Console / Bing Webmaster (pasos documentados para el usuario).
- F4.10 Política de privacidad.
- F4.11 Checklist final de SEO.

## FASE 5 — Formulario de contacto funcionando (`modulo/contacto-api`) — BLOQUEADA

No empieza hasta indicación explícita del usuario y hasta que el endpoint `/v1/contacto` exista
y esté desplegado en `api-sebastian-dev` (otro repositorio).

- F5.1 Cliente en `src/scripts/` contra `POST {PUBLIC_API_URL}/v1/contacto`.
- F5.2 `docs/integraciones/pendiente-api.md` con el contrato que necesita este sitio (para la
  sesión de la API).
- F5.3 Validación cliente, estados visibles, manejo de 4xx/5xx/429 en español.

## FASE 6 — Despliegue en Hostinger (`modulo/despliegue`)

**Regla de bloqueo (confirmada 2026-12-30):** no se despliega a producción mientras el correo de
contacto siga siendo el marcador `TU_CORREO@DOMINIO.COM` (`src/data/site.ts`). Si se llega a esta
fase sin el correo real, avisar al usuario antes de continuar.

- F6.1 Despliegue de prueba ("hola mundo").
- F6.2 `.htaccess`, cabeceras de seguridad/caché, redirecciones.
- F6.3 `DEPLOY.md`.
- F6.4 Documentación del cambio de dominio (AI Builder → este sitio), con validación del usuario.

## FASE 7 — Calidad y producción (`modulo/calidad`)

- F7.1 `astro check`, build sin avisos, enlaces rotos, validación HTML.
- F7.2 Lighthouse y axe (objetivo ≥95).
- F7.3 Desbordes 360/390/768/1280 px, claro/oscuro si aplica, movimiento reducido.
- F7.4 `npm audit`, semgrep si está disponible.
- F7.5 Informe final de producción.

## FASE 8 — Preparación para el panel (`modulo/panel-prep`)

- F8.1 `docs/panel.md` (URL, cookies de dominio compartido, CORS, datos expuestos).
- F8.2 Confirmar que los datos de la FASE 2 son sustituibles por llamadas a la API sin tocar
  componentes.
