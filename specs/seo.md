# FASE 4 — Módulo seo

Desglose SDD de la orden del usuario (Telegram, 2026-12-31, msg 471). IDs con prefijo `F4.`
(ya numerados en `plan-implementacion.md`). Cubre solo lo técnico autorizado de inmediato;
F4.6, F4.7 y F4.8 quedan bloqueados hasta que el usuario apruebe `docs/seo.md`.

## F4.1 — Estrategia

**Intención:** definir público, intención de búsqueda, palabras clave y páginas propuestas antes
de tocar código, con fuentes verificadas (no mitos, no volúmenes inventados).
**Criterio de aceptación:** `docs/seo.md` existe con las secciones que pide `CLAUDE.md`.
**Verificación:** lectura de `docs/seo.md`; búsquedas registradas con sus fuentes.
**Estado:** hecho — ver `docs/seo.md`. Pendiente de aprobación del usuario antes de F4.6/F4.7/F4.8.

## F4.2 — Metadatos únicos, canónica, Open Graph, Twitter Card

**Intención:** que cada página tenga título/descripción propios, URL canónica inequívoca, y una
vista previa de enlace consistente en redes.
**Criterio de aceptación:** `<link rel="canonical">` calculado desde `Astro.site`/`Astro.url` en
cada página; `og:title`, `og:description`, `og:image` (1200×630, imagen propia, no inventada —
diseñada con la paleta del sitio), `og:url`, `og:type`, `twitter:card=summary_large_image` y
equivalentes.
**Alcance:** aplica a las páginas que existen hoy (inicio, 404, privacidad); la estructura queda
lista para que páginas futuras (F4.6/F4.7) solo pasen `title`/`description` distintos.
**Verificación:** lectura del HTML compilado; comprobación de que la imagen OG carga (200) y mide
1200×630.

## F4.3 — JSON-LD (`Person`, `ProfessionalService`, `WebSite`)

**Intención:** describir a Sebastian Jimenez y el sitio en datos estructurados válidos.
**Criterio de aceptación:** 3 bloques `<script type="application/ld+json">` con `@context`
`https://schema.org`, cada uno con las propiedades requeridas de su tipo, usando solo datos ya
visibles en el sitio (nombre, descripción, URL, redes sociales si las hay). Sin `FAQPage`
(no hay preguntas frecuentes reales visibles todavía) ni `BreadcrumbList` (sitio de una sola
página, sin jerarquía que mostrar).
**Decisión por falta de especificación:** `ProfessionalService` no tiene beneficio de resultado
enriquecido confirmado por Google para un freelancer remoto (ver `docs/seo.md`); se incluye de
todas formas porque lo pide `CLAUDE.md` y es semánticamente correcto.
**Verificación:** cada bloque parsea como JSON válido (`JSON.parse`); propiedades requeridas
presentes contra la referencia de schema.org. No se pudo correr la Rich Results Test de Google
(exige una URL pública desplegada, y el sitio no está en producción todavía) — queda anotado como
no verificado contra esa herramienta específica.

## F4.4 — `sitemap.xml`, `robots.txt`, favicon/iconos/manifiesto, 404 propia

**Intención:** que los rastreadores encuentren y entiendan el sitio, y que una URL rota muestre
una página propia en vez de un error genérico.
**Criterio de aceptación:** `sitemap.xml` generado en la compilación con las páginas públicas
reales (no la 404); `robots.txt` que permite el rastreo y referencia el sitemap; iconos
(favicon ya existente, PNG 192/512, apple-touch-icon) y `site.webmanifest`; `src/pages/404.astro`
con el mismo diseño del sitio y enlace de vuelta al inicio.
**Verificación:** `npm run build` genera `dist/sitemap.xml` y `dist/robots.txt`; `astro check` sin
errores; comprobación visual/medida de la 404 (sin desbordes, mismo sistema de diseño).

## F4.5 — Core Web Vitals en móvil

**Intención:** confirmar que el sitio sigue rindiendo bien después de los cambios de FASE 3 y 4.
**Criterio de aceptación:** medición de LCP, CLS e INP/TBT con Chrome DevTools (trace de
rendimiento) emulando móvil, sobre la build de producción.
**Verificación:** números reportados, comparados contra los objetivos de `CLAUDE.md` (FASE 7:
Lighthouse ≥95, pero esa es la fase de auditoría final; aquí solo se mide y se reporta, sin
bloquear FASE 4 por eso).

## F4.10 — Política de privacidad

**Intención:** página real y honesta sobre qué datos trata el sitio hoy (ninguno recolectado
activamente: no hay analítica, el formulario de contacto sigue siendo `mailto:` hasta FASE 5).
**Criterio de aceptación:** `src/pages/privacidad.astro` con contenido verídico al estado actual
del sitio, sin inventar servicios ni promesas que no se cumplen todavía (se actualizará cuando
FASE 5 active el envío real y si se aprueba una analítica).
**Verificación:** lectura del contenido contra el estado real del repositorio (sin cookies, sin
analítica, formulario `mailto:`).

## Bloqueado hasta aprobación de `docs/seo.md`

- F4.6 Páginas de servicio.
- F4.7 Páginas de casos de estudio.
- F4.8 Estructura de blog/recursos.

## Diferido

- F4.9 Verificación Search Console/Bing: solo se puede completar con el sitio desplegado
  (FASE 6); por ahora `docs/seo.md` documenta los pasos pendientes para el usuario.
- F4.11 Checklist final de SEO: se cierra al final de esta tarea con lo verificado y lo no
  verificado, no antes.

## Implementación y verificación (2026-12-31)

- **F4.2:** `BaseLayout.astro` calcula `canonicalUrl` desde `Astro.site`/`Astro.url.pathname` y
  añade `og:*`/`twitter:*` con `public/og-image.png` (1200×630, diseño propio renderizado con la
  tipografía y paleta del sitio, no una captura ni un enlace inventado). Nuevo prop `noindex` para
  páginas que no deben indexarse (usado en `404.astro`).
- **F4.3:** 3 bloques JSON-LD (`Person`, `ProfessionalService`, `WebSite`) en todas las páginas,
  generados desde datos ya visibles (nombre, descripción, URL, redes de `src/data/site.ts` si
  existen). Parsean como JSON válido y traen las propiedades requeridas de cada tipo.
- **F4.4:** `src/pages/sitemap.xml.ts` (lista `/` y `/privacidad`, no la 404), `public/robots.txt`,
  `public/site.webmanifest`, `public/icon-192.png`, `public/icon-512.png`,
  `public/apple-touch-icon.png` (generados a partir del monograma real del sitio, no inventados),
  `src/pages/404.astro` con el mismo sistema de diseño y `noindex`.
- **F4.5:** Core Web Vitals móvil (Chrome DevTools, emulación 390×844, CPU 4x, red Fast 4G, build
  de producción): LCP 1818–2297 ms (2 corridas, variación normal de medición — similar al rango ya
  visto en FASE 3), **CLS 0.00** en ambas corridas. El mayor cuello de botella señalado
  (`RenderBlocking`, ~450–490 ms estimados) son las 2 hojas de estilo del sitio, preexistentes de
  FASE 1–3, no algo que esta tarea haya introducido.
- **F4.10:** `src/pages/privacidad.astro`, contenido verificado contra el estado real del
  repositorio (sin cookies, sin analítica, formulario `mailto:` sin servidor propio). Enlazada
  desde el pie de página para que no quede huérfana.

### Verificación

`astro check` → 0 errores; `npm run build` → 3 páginas generadas (`/`, `/404`, `/privacidad`) más
`/sitemap.xml`; `semgrep --config=auto` sobre `src/pages src/layouts src/components/Footer.astro
public/site.webmanifest` → 0 hallazgos; Chrome DevTools: 0 px de desborde en 360/390/768/1280 en
inicio, 404 y privacidad; `og-image.png` carga en 1200×630; `site.webmanifest` válido (2 iconos);
`noindex` confirmado en la 404.

**No verificado:** la Rich Results Test de Google (exige URL pública desplegada); Lighthouse
≥95 formal (queda para FASE 7, cuando el sitio esté más cerca de producción).

## F4.6-F4.8 — Páginas de servicio, AgenderCMS y blog (aprobado con ajustes, msg. 475)

Fuente única de hechos: `docs/hechos-verificados.md`. Todo lo que no esté ahí se omite o se
marca "por confirmar" abajo — no se publica como hecho.

### F4.6 — 4 páginas de servicio (`src/pages/servicios/[slug].astro`, datos en
`src/data/service-pages.ts`)

Por cada servicio de `src/data/services.ts`: `h1` propio, intro, "qué incluye" (tecnologías
reales de `hechos-verificados.md`), sección "cómo se trabaja" (reutiliza `src/data/process.ts`,
no se duplica contenido), CTA a `/#contacto`, JSON-LD `Service` + `BreadcrumbList` por página.
SEO local: Medellín, Antioquia, Colombia en title/description/h1 (natural, sin forzar) y en
`areaServed`/`provider.address` del JSON-LD (ciudad, sin dirección exacta).

**Por confirmar (no se publica):**
- Cómo presentar el trabajo en flujos de desarrollo asistidos por IA (ya marcado así en
  `hechos-verificados.md`) — no aparece en ninguna página de servicio todavía.
- Sin preguntas frecuentes: no hay ninguna real y visible en el sitio hoy. Si el usuario entrega
  preguntas reales, se añaden después (y entonces sí `FAQPage`).

Criterio de aceptación: cada página compila, su `h1` y JSON-LD mencionan solo hechos de
`docs/hechos-verificados.md`, sin cifras/plataformas/clientes inventados. Verificación: lectura
cruzada contra `hechos-verificados.md` punto por punto, JSON-LD parseado y validado
estructuralmente, 0px de desborde en 360/390/768/1280.

### F4.7 — AgenderCMS

Sin página de caso de estudio (ya era así). Tarjeta de inicio sin cambios: `enlace: null` se
mantiene — el usuario indicará cuándo añadir `https://agendercms.com`. Dashboard de visitas y
ColmedStatus: sin página, sin enlace (regla de FASE 2 vigente, reforzada por
`hechos-verificados.md`).

### F4.8 — Estructura de blog (sin artículos)

Content collection vacía (`src/content.config.ts`, Astro Content Layer, sin dependencia nueva):
`title`, `description`, `pubDate`, `categoria` opcional. `src/pages/blog/index.astro` (estado
vacío), `src/pages/blog/[categoria]/index.astro` (rutas generadas desde las categorías reales de
la colección — con 0 artículos, genera 0 páginas; no se inventan categorías), `src/pages/blog/
rss.xml.ts` (feed RSS 2.0 válido, canal sin `<item>`). Nada de texto de relleno.

### Navegación y enlazado interno

`Header.astro`/`Footer.astro`: los enlaces de ancla (`#servicios`, `#contacto`, etc.) pasan a
`/#servicios`, `/#contacto` (ruta absoluta) para que funcionen igual desde una página interior que
desde el inicio, sin JS adicional. Cada tarjeta de `Services.astro` enlaza a su página de
servicio. Cada página de servicio enlaza de vuelta a `/#contacto` y a `/servicios` (las otras 3).

### Sitemap

`src/pages/sitemap.xml.ts`: añade las 4 rutas de servicio y `/blog`. No añade rutas de categoría
(0 generadas hoy) ni `/blog/rss.xml` (no es una página para indexar).

### Re-medición (tras implementar)

Core Web Vitals móvil y 0px de desborde en 360/390/768/1280, repetidos sobre el build final con
las páginas nuevas — ver sección de abajo.

## Ajuste UX posterior — tarjetas de servicio clicables (msg. 484, misma rama modulo/seo)

Petición del usuario, 4 puntos:

1. **Tarjetas de `Services.astro` (inicio)**: toda la tarjeta clicable hacia `/servicios/<slug>`,
   un solo enlace (patrón de enlace extendido, sin enlaces anidados), "Ver servicio →" como
   indicador visual con contraste AA y estados hover/focus-visible/activo, nombre accesible que
   incluya el título del servicio, visible sin depender de hover (afecta también móvil).
   Criterio: 1 solo `<a>` por tarjeta, área clicable = toda la tarjeta (medida con
   `getBoundingClientRect`), contraste del indicador ≥ 4.5:1, `:focus-visible` visible.
2. **"Otros servicios" en `[slug].astro`**: sustituir los enlaces de texto por el mismo componente
   de tarjeta (ícono + título + descripción corta), cuadrícula 3 columnas escritorio / 1 columna
   móvil, sin desborde a 360/390/768/1280. Criterio: mismo componente reutilizado (no HTML
   duplicado), 0 desbordes en las 4 anchuras.
3. **Patrón reutilizable**: extraer el marcado de tarjeta a un componente único (`ServiceCard.astro`)
   usado en ambos sitios y en cualquier tarjeta futura que enlace a otra página. Regla añadida a
   `CLAUDE.md`. Criterio: `Services.astro` y `[slug].astro` importan el mismo componente.
4. **Verificación**: rastreo de enlaces (ningún enlace roto, sin anidados), medición de área
   clicable y contraste con script en navegador headless, sin capturas.

Alcance real que esto implica: mover el ícono SVG de cada servicio (hoy un array posicional en
`Services.astro`) a `src/data/services.ts` (`Servicio.icono`), para que el componente compartido
pueda renderizar el ícono correcto por slug en cualquier contexto, no solo por índice de la
cuadrícula del inicio.

Decisión por falta de especificación: "corrección de navegación" (mencionada en el mensaje pero
sin un punto propio) se interpreta como los puntos 1-2 — no se encontró otro defecto de
navegación en el código ni en las specs existentes; no se investiga ni se cambia nada adicional
de navegación sin que el usuario lo confirme.

No se toca: la cuadrícula de `/servicios` (el hub) porque esa página no existe todavía en el
proyecto (no hay ruta `src/pages/servicios/index.astro`); la regla en `CLAUDE.md` deja el patrón
listo para cuando se cree.

## Ajuste de textos — tono profesional y hechos del CV (msg. 490, misma rama modulo/seo)

Fuente de hechos actualizada por el usuario (él es la fuente): `docs/hechos-verificados.md`
pierde la mención a C#, pierde los ejemplos de ventas/inventario de comercio y de parqueaderos, y
gana la mención a Astro como tecnología que usa.

1. **Tono en páginas de servicio y tarjetas del inicio**: reescribir como profesional senior
   orientado a resultados, sin listas de herramientas ni jerga operativa. Máximo una frase de
   tecnología cuando aporte al cliente. Regla nueva en `CLAUDE.md`. Criterio: lectura de
   `service-pages.ts` y `services.ts` sin viñetas de tecnología ni términos (Systemd, Composer,
   PHP-FPM, Bootstrap) fuera de `docs/hechos-verificados.md`.
2. **Sitios web**: enfoque conceptual (rapidez, claridad, conversión a contacto, SEO, a medida,
   puesta en producción); quitar Bootstrap/Tailwind; una frase: Astro para contenido, Laravel para
   panel administrable. Criterio: `incluye` sin listas de tecnología salvo esa frase.
3. **Aplicaciones a medida**: quitar C#, ventas/inventario de ventas/parqueaderos; conceptual
   (digitalizar procesos, paneles, centralizar información, automatización, reportes); ejemplos
   permitidos: agendas/citas, gestión de solicitudes con estados. Criterio: 0 menciones a C#,
   ventas, inventario de ventas o parqueadero en `aplicaciones-a-medida`.
4. **Infraestructura**: sin lista de herramientas, solo los 3 hechos permitidos (configuración de
   servidores, publicación de aplicaciones, diagnóstico en producción); sin inventar garantías,
   respaldos, monitoreo o disponibilidad. Criterio: 0 nombres de herramienta en `intro`/`incluye`,
   0 palabras de disponibilidad/garantía no verificadas.
5. **Ubicación**: la frase larga de Medellín/Latinoamérica sale de las 4 páginas de servicio y se
   dice una sola vez en el inicio (`About.astro`, sección Sobre mí). Se conserva "Medellín" en
   `metaTitle`/`metaDescription`/JSON-LD de cada página de servicio y del sitio, para el SEO local.
   Criterio: 0 apariciones de la frase larga en `service-pages.ts`; 1 aparición en `About.astro`.
6. **Tiendas en línea**: no se toca ningún texto de `tiendas-en-linea` en `service-pages.ts` ni
   `services.ts`. Dependencias a avisar si el usuario decide eliminar el servicio: tarjeta en
   `services.ts` (inicio y "otros servicios" de las demás páginas de servicio, vía `ServiceCard`),
   ruta generada `src/pages/servicios/tiendas-en-linea/`, entrada en `sitemap.xml` (generada por
   `@astrojs/sitemap` desde las rutas). No hay enlace en `Header.astro`, `Footer.astro` ni hub
   (no existe) que dependa del slug directamente — confirmado por búsqueda en el repo.
7. **Resto del sitio**: revisar inicio, tarjetas, metadatos y JSON-LD por contradicciones con los
   puntos 1-5. Confirmado por búsqueda en el repo: `BaseLayout.astro`, `docs/seo.md`,
   `Header.astro`, `Footer.astro` y los JSON-LD de `[slug].astro`/`BaseLayout.astro` no mencionan
   C#, ventas ni parqueadero — sin cambios ahí. `About.astro` lista "Astro" como tecnología que
   falta (se añade, pedido explícito del usuario); esa misma lista ya incluye WordPress, Joomla,
   WooCommerce y Next.js, que no están en `docs/hechos-verificados.md` — decisión por falta de
   especificación: no se tocan porque el mensaje del usuario no pide revisar esa lista de
   habilidades y no contradicen los puntos 1-5; se reporta como hallazgo pendiente de su decisión,
   no se corrige sin que él lo pida.

Verificación: rastreo de enlaces internos (0 rotos), desbordes a 390/1280 px, lectura cruzada de
cada texto nuevo contra `docs/hechos-verificados.md`.

## Retiro de tiendas en línea y reescritura de proyectos (msg. 493, misma rama modulo/seo)

Aprobado el reporte del msg. 490 (commit `df932d0`). Criterio de producto aplica: recorrido de
clics, descubribilidad, estados vacíos, impacto cruzado.

1. **Retirar tiendas en línea**: quitar el objeto `tiendas-en-linea` de `services.ts` y
   `service-pages.ts` (la ruta `/servicios/tiendas-en-linea` se genera desde `servicios`, así que
   desaparece sola; el `sitemap.xml` también, porque se genera desde el mismo arreglo — confirmado
   leyendo `src/pages/sitemap.xml.ts`). Quitar la mención en `CLAUDE.md` (línea de ejemplo de la
   FASE 4) y en `docs/seo.md` (palabra clave, página propuesta); anotar en `docs/seo.md` "fuera de
   alcance por ahora; se añade cuando haya un caso real". Quitar el bloque de `hechos-verificados.md`
   sobre tiendas en línea. Renumerar `numero` de `infraestructura` a `03 / INFRA`. Ajustar
   `.service-grid` (inicio) a 3 columnas (900px → 2, 700px → 1) y `.otros-grid` a 2 columnas por
   defecto (700px → 1; ya no hace falta el paso intermedio de 3). El hub (`/servicios`) no existe
   todavía (confirmado, no hay `index.astro` en esa carpeta): no hay nada que editar ahí, queda
   anotado para cuando se construya. Criterio: 0 menciones a `tiendas-en-linea` fuera del historial
   (`prompts.md`, entradas pasadas de `project-map.md`/`specs/seo.md`, que no se reescriben por ser
   registro histórico), build genera 7 páginas, grids sin huecos ni desbordes en 360/390/768/1280.
2. **Proyectos del inicio**: AgenderCMS sin cambios de fondo (ya sin cifras). Renombrar el proyecto
   "ColmedStatus" (nombre interno, no debía publicarse) a "Plataforma de gestión de tickets y
   tareas", descripción conceptual con contexto "entorno empresarial en Colombia", sin nombre de
   empresa/cliente/repositorio. "Dashboard de visitas": descripción con el hecho confirmado
   "millones de registros", mismo contexto conceptual. Quitar la etiqueta "COLMEDSTATUS /
   SIMULATOR" de la maqueta CSS en `Projects.astro` (quedaba visible en el HTML). Campo `imagen`:
   ya existe en `Proyecto`; se añade `object-fit: cover` + tamaño fijo del contenedor (ya fijo por
   `min-height`) para que, cuando llegue una imagen real, no haya salto de layout (CLS 0). Tarjetas
   sin `enlace` (las 3, hoy) no deben parecer enlace a otra página: se mantiene el CTA explícito
   "Hablemos de un proyecto similar" hacia `#contacto` (no es un enlace al proyecto, es invitación a
   contacto, ya honesto). Se añade el patrón de tarjeta-completa-clicable condicionado a
   `proyecto.enlace` (hoy inactivo porque las 3 son `null`, listo para cuando haya un enlace real).
   Criterio: 0 ocurrencias de "ColmedStatus"/"COLMEDSTATUS" en el HTML generado; 0 cifras no
   verificadas; CLS 0.00 medido.
3. **About.astro**: quitar la píldora "WooCommerce" (dependía del servicio retirado). "Astro" ya
   se había añadido en la ronda anterior. WordPress, Joomla y Next.js no se tocan (no están en el
   CV); se marcan "por confirmar" aquí en `specs/seo.md`, no se cambia su estado en el sitio hasta
   que el usuario lo indique.
4. **`docs/hechos-verificados.md`**: quitar el paréntesis "(inmobiliaria)" del ejemplo de
   agendas/citas (proyecto de práctica, no se publica el contexto); añadir bajo "NO publicar" que
   no se afirma experiencia en tiendas en línea, ventas ni pasarelas de pago (servicio retirado);
   añadir el hecho confirmado "Dashboard de visitas (entorno empresarial): procesa/visualiza
   millones de registros (confirmado por el usuario 2027-01-01), sin nombre de empresa ni cifra
   adicional". C# y la sección de tiendas en línea ya habían salido en la ronda anterior/este mismo
   cambio.
5. **`project-map.md` → "Pendientes del usuario"**: añadir imágenes saneadas de la plataforma de
   tickets y del dashboard (datos ficticios, sin nombres/logos/cifras reales), correo real, redes,
   enlace de AgenderCMS, decisión sobre WordPress/Joomla/Next.js.
6. **Resto del sitio**: revisar inicio, metadatos, JSON-LD, sitemap, hub (no existe), menú y pie
   por contradicciones con esto y con el tono de la ronda anterior; no se reescribe lo ya aprobado
   (descripciones de sitios-web/aplicaciones-a-medida/infraestructura quedan como están).
7. **Verificación**: rastreo de enlaces (0 rotos, 0 huérfanos, sin secciones vacías enlazadas),
   desbordes a 360/390/768/1280, CLS 0.00, recorrido de clics desde el inicio a cada servicio.

No se fusiona a `develop` hasta confirmación del usuario (igual que las rondas anteriores de esta
rama); se levanta el servidor local para que lo revise por el túnel ya configurado.
