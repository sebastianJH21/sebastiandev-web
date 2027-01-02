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

- [x] F3.1 Estados del formulario (enviando/éxito/error) — error en coral `--error: #e0b0a0`
  (10.22:1 vs fondo), ícono de alerta y prefijo "Error:"; envío sigue en `mailto:` (FASE 5 sin
  tocar).
- [x] F3.2 Manrope y DM Mono alojadas en `public/fonts/` (3 `.woff2`), `font-display: swap`,
  preload del peso principal; Google Fonts retirado.
- [x] F3.3 Fondo de ruido → campo de partículas en canvas (revisión 2026-12-31, msg 468): 3
  capas de profundidad, deriva y parpadeo, parallax con puntero fino, pausa en pestaña oculta,
  estático con `prefers-reduced-motion`, respaldo al degradado base sin canvas. Opacidad ajustada
  (pico 0.26) tras medir el peor caso de contraste — detalle en `specs/mejoras-diseno.md`.
- [x] F3.4 Accesibilidad: enlace "Saltar al contenido", `.menu-toggle` a 44×44 px, `.back-top`
  con área clicable ampliada, `.form-note` y `.project-index` con contraste AA (5.62:1 y 4.82:1).
- [x] F3.5 Indicador de sección activa (`aria-current="true"` + subrayado fijo) vía
  `src/scripts/nav-active.js`; menú móvil accesible ya venía de FASE 1.
- [x] F3.6 `Proyecto.imagen` añadido (en `null` los 3); sin cambio visual mientras no haya imagen.
- [x] F3.7 Sin cambios adicionales necesarios (cubierto por F3.2); 0 `<img>` en el sitio.
- [x] F3.8 `html { overflow-x: hidden }` corrige la métrica; Hero y anillo decorativo sin tocar,
  como pidió el usuario.

**FASE 3 completa, verificada sin desbordes en 360/390/768/1280 px** (`astro check` 0 errores,
`npm run build` sin avisos, `semgrep` 0 hallazgos, medición en Chrome DevTools — detalle en
`specs/mejoras-diseno.md`). **Detenida antes de fusionar en `develop`**, según instrucción.

## FASE 4 — SEO (`modulo/seo`)

- [x] F4.1 Estrategia en `docs/seo.md` — **aprobada con ajustes** (msg. 475).
- [x] F4.2 Metadatos únicos, canónica, Open Graph, Twitter Card (imagen propia 1200×630).
- [x] F4.3 JSON-LD (`Person`, `ProfessionalService`, `WebSite`, `Service`, `BreadcrumbList`).
- [x] F4.4 `sitemap.xml`, `robots.txt`, favicon/iconos/manifiesto, 404 propia (`noindex`).
- [x] F4.5 Core Web Vitals móvil medidos: LCP ~1.8-2.3s, CLS 0.00 (detalle en `specs/seo.md`).
- [x] F4.6 4 páginas de servicio (`/servicios/<slug>`), SEO local Medellín/Antioquia/Colombia.
- [ ] F4.7 Casos de estudio — AgenderCMS sin página (solo tarjeta, enlace cuando el usuario lo
  indique); Dashboard de visitas y ColmedStatus sin página ni enlace (regla vigente).
- [x] F4.8 Estructura de blog preparada (listado, categorías, RSS) sin artículos.
- [x] F4.10 Política de privacidad (`src/pages/privacidad.astro`), enlazada desde el pie.
- [ ] F4.9 Verificación Search Console/Bing — diferida a FASE 6 (necesita sitio desplegado).
- [ ] F4.11 Checklist final — pendiente del cierre completo de FASE 4.
- [x] F4.12 Tarjetas de servicio clicables en su totalidad (inicio y "Otros servicios"),
  componente único `ServiceCard.astro`, regla añadida a `CLAUDE.md` (msg. 484) — verificado:
  `astro check` 0 errores, `npm run build` 8 páginas, 1 enlace por tarjeta sin anidados (rastreo
  en 5 páginas, 0 rotos), contraste del indicador 13.9:1, foco visible, área clicable = tarjeta
  completa salvo el radio de esquina, 1/2/3 columnas en 360-390/768/1280 sin desborde.
- [x] F4.13 Ajuste de textos: tono senior sin jerga/herramientas en páginas de servicio y
  tarjetas del inicio (regla nueva en `CLAUDE.md`); `docs/hechos-verificados.md` actualizado
  (sin C#, sin ventas/parqueadero, con Astro); sitios-web y aplicaciones-a-medida reescritas
  (sin Bootstrap/Tailwind/C#/ventas/parqueadero, una frase Astro+Laravel en sitios-web);
  infraestructura sin lista de herramientas ni disponibilidad/garantías inventadas; frase de
  ubicación movida de las 4 páginas de servicio a `About.astro` (1 sola vez), Medellín se
  conserva en metaTitle/metaDescription/JSON-LD; `tiendas-en-linea` sin tocar (msg. 490) —
  verificado: `astro check` 0 errores, `npm run build` 8 páginas, 0 enlaces rotos (6 únicos),
  0 términos prohibidos fuera de `tiendas-en-linea`, 0 desbordes en inicio y las 3 páginas
  reescritas a 390/1280 px, frase de ubicación y "Astro" presentes 1 vez en el inicio.
  Dependencias de `tiendas-en-linea` si se decide eliminar: tarjeta en `services.ts` (aparece en
  inicio y en "Otros servicios" de las demás páginas vía `ServiceCard`), ruta generada
  `/servicios/tiendas-en-linea/`, su entrada en `sitemap.xml` (automática); no depende de
  `Header.astro`/`Footer.astro` ni de un hub (no existe). Hallazgo no corregido (fuera de
  alcance, reportado al usuario): `About.astro` lista WordPress, Joomla, WooCommerce y Next.js
  como habilidades, sin respaldo en `docs/hechos-verificados.md`.
- [x] F4.14 Retiro del servicio "Tiendas en línea" (msg. 493): quitado de `services.ts`,
  `service-pages.ts`, `CLAUDE.md` y `docs/seo.md` (anotado "fuera de alcance por ahora" ahí y en
  `docs/hechos-verificados.md`); quedan 3 servicios, grids del inicio (3 cols) y "otros servicios"
  (2 cols) ajustados. Proyectos del inicio reescritos: "ColmedStatus" renombrado a "Plataforma de
  gestión de tickets y tareas" (se quitó también el texto "COLMEDSTATUS" de su maqueta CSS),
  "Dashboard de visitas" con el hecho confirmado "millones de registros"; ambos conceptuales, sin
  nombre de empresa. `About.astro`: quitada la píldora WooCommerce y la frase "experiencias de
  e-commerce" (contradecía el retiro); WordPress/Joomla/Next.js sin tocar. `projects.css`: imagen
  con `object-fit: cover` para CLS 0 cuando llegue una imagen real; patrón de tarjeta-completa-
  clicable listo para cuando `proyecto.enlace` tenga un valor (hoy inactivo, las 3 son `null`) —
  verificado: `astro check` 0 errores, `npm run build` 7 páginas, 0 enlaces rotos/huérfanos,
  0 menciones a "tiendas-en-linea"/"ColmedStatus" en el HTML generado, CLS 0.00, sin desbordes a
  360/390/768/1280.

## FASE 5 — Formulario de contacto funcionando (`modulo/contacto-api`)

- [ ] BLOQUEADA. No empieza hasta indicación explícita del usuario, aunque las fases 0-4, 6 y 7
  ya estén en producción con el formulario usando `mailto:`.

## FASE 6 — Despliegue en Hostinger (`modulo/despliegue`)

- [x] F6.1 — `public/.htaccess`: cabeceras de seguridad, caché y redirecciones http→https y
  www→sin-www. No probado en servidor real (no hay uno en este modo de preparación).
- [x] F6.2 — Build estática verificada sobre `develop`: `npm run build`, 7 páginas, sin errores.
- [x] F6.3 — `DEPLOY.md`: guía paso a paso para Hostinger (Git o subida manual) y qué hacer con
  el dominio en AI Builder, con un punto sin confirmar marcado explícitamente para soporte de
  Hostinger. Nada ejecutado sobre la cuenta real.
- [x] F6.4 — Lista de verificación previa a publicar en `DEPLOY.md`, separando lo ya verificado
  en FASE 7 de lo que solo se puede comprobar ya publicado.
- **No se ha publicado ni tocado el dominio real** (orden explícita del usuario). Ver
  `specs/despliegue.md`.

## FASE 7 — Calidad y producción (`modulo/calidad`)

- [x] F7.1 Comprobaciones automáticas: `astro check` 0 errores, `npm run build` 7 páginas sin
  avisos nuevos, 0 enlaces rotos (131 revisados), `html-validate` — 3 hallazgos reales corregidos
  (botón sin `type`, `aria-label` sin rol ARIA ×2); `no-inline-style` (8, patrón preexistente
  desde FASE 1) documentado como aceptado, no corregido (no es error de validez HTML).
- [x] F7.2 Accesibilidad: 94→100/100 en Lighthouse (home y `/servicios/sitios-web/`, móvil y
  escritorio) tras corregir `heading-order` (`About.astro` h3→h2), `target-size` (`.footer-links
  a` a 46px de alto) y el `aria-label` del logo. 1 hallazgo de peso 0 aceptado (detalle y por qué
  en `specs/calidad.md`, F7.2). Buenas prácticas, SEO y exploración agéntica: 100/100.
- [x] F7.3 Sin desbordes en 360/390/768/1280 px (inicio). Movimiento reducido no re-verificado
  (sin cambios en animaciones; cubierto en FASE 3).
- [x] F7.4 Core Web Vitals sin regresión: LCP 313ms, CLS 0.00 en local sin limitación.
- [x] F7.5 `npm audit`: 5 vulnerabilidades, todas preexistentes en `SECURITY-BACKLOG.md` (cadena
  de Astro), ninguna nueva. `semgrep` 0 hallazgos en los archivos tocados.

**FASE 7 completa** (detalle en `specs/calidad.md`). Auditoría corrida sobre `develop`
(commit `9e921d9`); no incluye aún F2.2 (correo/redes), que sigue en cola de aprobación en
`modulo/contenido`.

## FASE 8 — Preparación para el panel (`modulo/panel-prep`)

- [x] F8.1 — `docs/panel.md`: arquitectura de los 3 dominios, cookies compartidas
  `.sebastiandev.pro`, CORS para `panel.sebastiandev.pro` (a implementar en el otro repositorio) y
  qué datos salen hoy (ninguno). Sin código del panel en este repositorio. Ver `specs/panel-prep.md`.
- [x] F8.2 — Verificado: `src/data/*.ts` ya exporta datos tipados por nombre; un cambio futuro a
  llamadas de API no tocaría componentes. Sin cambios de código (patrón ya existente desde FASE 2).

## Cola de aprobación

- F7 — "[F7] Auditoría de calidad: accesibilidad, HTML y enlaces", PR #3 (`modulo/calidad` →
  `develop`), etiqueta `aprobado`. Revisor APROBADO, QA PASA. **Aprobada por el usuario (2027-01-02)
  y fusionada en `develop`.**
- F8 — "[F8] Preparación para el panel futuro", PR #4 (`modulo/panel-prep` → `develop`), etiqueta
  `aprobado`. Revisor APROBADO (sin QA, solo documentación). **Aprobada por el usuario (2027-01-02)
  y fusionada en `develop`.**
- F6 — "[F6] Preparación de despliegue (sin publicar)", PR #5 (`modulo/despliegue` → `develop`),
  etiqueta `aprobado`. Revisor APROBADO (sin QA: config declarativa sin lógica, sin servidor real
  para probarla). **Aprobada por el usuario (2027-01-02) y fusionada en `develop`.** No toca el
  dominio real.
- F4.14 — "[F4.14] Retira el servicio de tiendas en línea y ajusta proyectos del inicio", PR #1
  (`modulo/seo` → `develop`), etiqueta `aprobado`. Revisor APROBADO, QA PASA. **Aprobada por el
  usuario (2027-01-01) y fusionada en `develop`** (commit `1ca3d90`). QA de integración en
  `develop` encontró 1 defecto preexistente (no introducido por esta fusión): `contact-form.js`
  lanzaba `TypeError` en consola en páginas sin `#contactForm` (servicios, blog, privacidad), por
  cargarse global desde `BaseLayout.astro` sin comprobar que el formulario existiera. Corregido con
  una guarda (`if (contactForm && formStatus)`), commit `ad7134b`, directo en `develop` (reparación
  sin módulo). Reverificado por QA: PASA, 0 errores de consola en las 6 rutas, envío del formulario
  en el inicio sigue funcionando.

## Pendientes del usuario

- Correo de contacto real (reemplaza el marcador `TU_CORREO@DOMINIO.COM` en `src/data/site.ts`).
- Redes sociales a mostrar (LinkedIn/GitHub/otras), si el usuario quiere incluirlas.
- Enlace de AgenderCMS cuando el proyecto esté publicado (`src/data/projects.ts`).
- Imágenes saneadas (datos ficticios, sin nombres de clientes, logos ni cifras reales) de la
  plataforma de gestión de tickets y tareas y del dashboard de visitas — nunca enlace, solo
  imagen cuando el usuario la entregue.
- Decisión sobre WordPress, Joomla y Next.js en `About.astro`: no están en el CV, quedan "por
  confirmar" en `specs/seo.md`; no se tocan hasta que el usuario lo indique.

**Regla de despliegue (confirmada 2026-12-30):** no se despliega a producción (FASE 6) mientras
el correo de contacto siga siendo el marcador `TU_CORREO@DOMINIO.COM`. Si se llega a ese punto sin
el correo real, avisar al usuario antes de continuar.

## Decisiones por falta de especificación (registro)

- F0: línea `./template-ux` del `.gitignore` eliminada por ser un patrón inválido que
  contradecía la regla de conservar `template-ux/` versionado (detalle en `specs/base.md`,
  F0.5).
- F0: plantilla `minimal` de `create-astro`, TypeScript `strict`, sin `AGENTS.md` del scaffold
  (ya existe `CLAUDE.md` con ese rol) (detalle en `specs/base.md`, F0.3).
