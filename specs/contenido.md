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
