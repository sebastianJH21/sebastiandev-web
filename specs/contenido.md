# FASE 2 — Módulo contenido

Desglose SDD de la orden del usuario (Telegram, 2026-12-30, msg 451). IDs con prefijo `F2.`.

## F2.1 — Archivos de datos para servicios, proyectos, proceso y textos

**Intención:** centralizar el contenido editable en `src/data/*.ts` para poder cambiarlo sin tocar
los componentes, tal como pide `plan-implementacion.md`.
**Alcance:** se centraliza el texto (encabezados, números, títulos, descripciones, etiquetas,
enlace de proyecto) de Servicios, Proceso y Proyectos, y el correo de contacto. No se centraliza
el marcado visual propio de cada tarjeta (iconos SVG de servicios, maquetas CSS de cada proyecto):
es decorativo y fijo por diseño, no contenido editable; moverlo a datos solo añadiría
indirección sin beneficio real (YAGNI). Se mantiene inline en el componente, indexado por
posición junto al dato correspondiente.
**Decisión por falta de especificación:** la vinculación entre el dato (texto) y su marcado
visual (icono/maqueta) se hace por índice de arreglo, no por una clave explícita. Es la opción
más simple que no rompe nada: hoy ambos arreglos tienen el mismo tamaño y orden fijo. Si en el
futuro el número de servicios/proyectos cambia de forma independiente de sus visuales, habrá que
revisarlo (anotado, no bloqueante).
**Criterio de aceptación:** `Services.astro`, `Process.astro`, `Projects.astro`, `Contact.astro`,
`Footer.astro` y `contact-form.js` leen de `src/data/*.ts` en vez de tener el texto hardcodeado;
el HTML generado es idéntico en estructura y conteo de elementos al de antes de este cambio.
**Verificación:** `astro check` (0 errores), `npm run build`, conteo de nodos en `dist/index.html`
(`service-card` ×4, `process-step` ×4, `project-card` ×3 — igual que antes), y en navegador real
(Chrome DevTools contra `localhost:4322`): mismos conteos, sin errores de consola, iconos y
maquetas de proyecto presentes.

## F2.2 — Correo real y enlaces a redes

**Intención:** reemplazar el marcador `TU_CORREO@DOMINIO.COM` por el correo real y añadir redes
si el usuario las facilita.
**Regla de negocio pendiente:** el correo de contacto y las redes sociales son datos que solo el
usuario puede dar; no se pueden derivar de la spec ni inventar. Preguntado por el canal de
Telegram activo (ver mensaje de cierre de esta sesión).
**Decisión por falta de especificación (mientras no haya respuesta):** se centraliza el correo en
un único lugar (`src/data/site.ts`, campo `contactEmail`), usado tanto por `Contact.astro` como
por `contact-form.js`, para que cuando llegue el correo real baste con editar ese archivo. Las
redes se modelan como un arreglo `social: EnlaceSocial[]` vacío; `Footer.astro` solo renderiza esa
sección si el arreglo tiene elementos (estado vacío = no agregar marcado nuevo, igual que
`template-ux`, que no tiene sección de redes).
**Criterio de aceptación:** ningún correo real ni enlace de red se escribe en el código hasta que
el usuario los entregue; mientras tanto el sitio se ve y funciona igual que en FASE 1.
**Verificación:** `grep TU_CORREO` en `dist/index.html` (sigue presente, 3 ocurrencias: texto
visible, `mailto:` y el aviso del formulario); captura de estado en `project-map.md` como
pendiente del usuario.

## F2.2 (resuelto 2027-01-02) — Correo, GitHub y LinkedIn reales

**Orden del usuario (Telegram, msg 514):** correo `sebastianjimenez2108@outlook.com`, GitHub
`https://github.com/sebastianJH21`, LinkedIn `https://www.linkedin.com/in/sebastian-jimenez-ba6924318`.
Reemplazar el marcador en todo el sitio (correo visible, `mailto:`, JSON-LD), dejar el correo
configurable por variable de entorno con ese valor por defecto, quitar la guarda de envío si ya no
aplica, añadir GitHub/LinkedIn donde corresponda (pie, contacto, `sameAs`) con
`rel="noopener noreferrer"` y `target="_blank"` solo en enlaces externos, sin añadir otras redes.
**Alcance real:** el correo y las redes ya estaban centralizados en `site.ts` y consumidos por
`Contact.astro`, `Footer.astro`, `contact-form.js` y (vía `sameAs`) `BaseLayout.astro` — solo hace
falta el valor real y, al quedar real, usarlo también en el campo `email` del JSON-LD de
`personLd`, que antes no existía (no había correo real que poner). La guarda de
`contact-form.js` que bloqueaba el envío si el correo seguía siendo el marcador deja de aplicar
porque el correo ya no es el marcador; se quita (dead code), no se reemplaza por otra validación
porque no hay ninguna regla de negocio nueva que lo pida.
**Decisión por falta de especificación:** la variable de entorno se llama `PUBLIC_CONTACT_EMAIL`
(no `CONTACT_EMAIL` como dice la orden en lenguaje de negocio) porque `contact-form.js` se ejecuta
en el cliente y Astro/Vite solo exponen al bundle del navegador las variables con prefijo
`PUBLIC_`; sin ese prefijo, `import.meta.env.CONTACT_EMAIL` sería `undefined` en producción. Mismo
patrón que `PUBLIC_API_URL` ya definido para la FASE 5 en `CLAUDE.md`.
**Criterio de aceptación:** 0 ocurrencias de `TU_CORREO@DOMINIO.COM` en `dist/`; correo, GitHub y
LinkedIn visibles en el pie y en "Contacto"; `sameAs` y `email` presentes en el JSON-LD `Person`;
enlaces externos (GitHub, LinkedIn) con `target="_blank"` y `rel="noopener noreferrer"`; el enlace
`mailto:` sigue funcionando; el formulario ya no depende de la guarda de placeholder.
**Verificación:** `astro check` (0 errores), `npm run build`, `grep -r "TU_CORREO" dist/` (0
resultados), lectura de `dist/index.html` para confirmar correo/GitHub/LinkedIn y JSON-LD, revisión
visual en Chrome DevTools (pie y sección contacto, 390/1280 px, sin desbordes).

## F2.2.1 (resuelto 2027-01-02) — Rechazo de PR #2 y reubicación de GitHub/LinkedIn

**Orden del usuario (Telegram, msg 519):** "2 no esta ok, al abrir el tunel y bajar al formulario
sigue apareciendo el correo TU_CORREO@DOMINIO.COM y los links de github y de LinkedIn tampoco con
visibles. Sin embargo esos dos link nos deberian ir en el formulario, deberian ir en la sesión de
proyectos, puede ser al final despues del ultimo proyecto que se muestra."
**Investigación del reporte del correo placeholder:** reproducido el build de `modulo/contenido`
en un árbol aislado (`git worktree`, sin tocar `dist/` compartido) — `grep -c TU_CORREO
dist/index.html` → `0`; correo, GitHub y LinkedIn correctos en el HTML generado. El código de F2.2
era correcto. Causa real: el servidor de previsualización que el usuario probó por el túnel servía
`dist/` del árbol de trabajo principal, que se sobrescribió con builds posteriores de otras ramas
(`modulo/calidad`, `develop`) antes de que el usuario terminara de probar — no es un defecto de
código de F2.2. **Decisión por falta de especificación:** no se reabre F2.2 como defecto; se deja
esta nota y, de ahora en más, cualquier verificación de build para pruebas del usuario se hace en
un árbol aislado (`git worktree`), nunca en el árbol principal compartido con otras ramas.
**Regla de negocio (alcance, no ambigua):** el usuario pide explícitamente que GitHub/LinkedIn no
vayan en el formulario de contacto, sino al final de la sección "Proyectos", después del último
proyecto mostrado.
**Alcance real:** se retira `.contact-social` de `Contact.astro` (el correo real con `mailto:`
permanece ahí, solo se retiran los dos enlaces externos); se añade un bloque `.projects-social` en
`Projects.astro`, fuera de la rama condicional de lista/estado vacío, para que se muestre siempre
al final de la sección. El pie (`Footer.astro`) no se toca: el usuario solo se refirió al
formulario, y un enlace de navegación global en el pie no contradice pedir que no estén *en el
formulario*.
**Criterio de aceptación:** 0 ocurrencias de `TU_CORREO@DOMINIO.COM` en `dist/`; `Contact.astro` ya
no contiene enlaces a GitHub/LinkedIn; ambos enlaces aparecen en `Projects.astro`, después del
último proyecto (o del mensaje de estado vacío), con `target="_blank"` y `rel="noopener
noreferrer"`.
**Verificación:** build aislado (`git worktree`) + `grep -c TU_CORREO`, `grep -c contact-social`
(0), y lectura del HTML generado confirmando `projects-social` justo antes del cierre de
`#proyectos` con los dos enlaces reales.

## F2.3 — Proyectos: enlaces y capturas solo con autorización

**Intención:** no publicar enlaces externos ni capturas de los 3 proyectos sin que el usuario
autorice cuáles y entregue el material.
**Alcance real:** `template-ux` ya mostraba estos 3 proyectos con su descripción pero sin enlaces
externos reales (el CTA apuntaba a `#contacto`); no se inventa ningún dato nuevo. Se modela el
campo `enlace: string | null` en `src/data/projects.ts`, hoy `null` en los tres, con
`proyecto.enlace ?? "#contacto"` en el componente — mismo comportamiento visible que antes.
**Regla de negocio pendiente → resuelta (Telegram, 2026-12-30, msg 456):** el proyecto llamado
"PsicoCMS" en `template-ux` se renombra a **AgenderCMS** (nombre real del producto propio; sigue
sin enlace porque aún no está publicado). "Dashboard de visitas" y "ColmedStatus" son proyectos de
la empresa donde trabaja el usuario y no se pueden publicar con enlace; cuando el usuario entregue
material para ellos, será solo imagen, nunca enlace.
**Criterio de aceptación:** ningún enlace externo ni imagen de proyecto se agrega sin autorización
explícita; el nombre AgenderCMS queda reflejado en el dato y en el HTML generado.
**Verificación:** lectura de `src/data/projects.ts` (título "AgenderCMS", los 3 campos `enlace` en
`null`); `grep AgenderCMS dist/index.html`.

## F2.4 — Estado vacío por sección

**Intención:** que si una sección de datos queda sin elementos no se rompa el diseño.
**Criterio de aceptación:** `Services.astro`, `Process.astro` y `Projects.astro` muestran un
mensaje neutro (reutilizando la clase `.muted` ya existente en `global.css`, sin CSS nuevo) en vez
de una grilla vacía o rota cuando su arreglo de datos está vacío.
**Verificación:** lectura del código (rama `length > 0 ? grilla : mensaje`); no se fuerza el caso
vacío en el sitio real porque hoy los tres arreglos tienen contenido (no es una regresión
verificable visualmente sin vaciar los datos a propósito, lo cual sacaría al sitio de su estado
real; se deja como revisión de código, no de navegador).

## Fuera de alcance de F2

No se añade sección de "síguenos"/redes visualmente nueva: si el usuario entrega redes, se
renderizan dentro de `.footer-links` ya existente (mismo estilo, sin maquetación nueva), evitando
ampliar el diseño más allá de lo que pide `CLAUDE.md` para esta fase. No se toca el formulario de
contacto más allá de centralizar el correo (el diseño de estados enviando/éxito/error es F3.1,
explícitamente fuera de esta fase). No se agregan imágenes de proyecto (F3.6/F4, y requiere
autorización F2.3).
