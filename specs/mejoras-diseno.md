# FASE 3 — Módulo mejoras-diseno

Desglose SDD de la orden del usuario (Telegram, 2026-12-30, msg 456). IDs con prefijo `F3.`.

Por instrucción explícita, esta entrada cubre solo el paso previo que pide `CLAUDE.md` para esta
fase: **"Antes de implementar, lista aquí el estado actual medido de cada punto y confirma
conmigo cualquier cambio que altere la apariencia más allá de lo descrito."** No se ha
implementado ningún cambio de FASE 3 todavía. Medido con `npm run build` + `npm run preview` +
Chrome DevTools (`getBoundingClientRect`, `getComputedStyle`, contraste calculado con la fórmula
WCAG, `list_network_requests`) a 360, 390, 768 y 1280 px, más lectura directa de `src/styles/*`.

## F3.1 — Formulario de contacto: preparar estados (envío real sigue en FASE 5)

**Estado medido:** `.form-status` tiene un único estilo (`color: var(--mint)`) para cualquier
mensaje; no diferencia enviando/éxito/error. `aria-live="polite"` ya está presente.
**Cambio propuesto:** variantes visuales (color, quizá un icono) por estado, sin tocar el envío
(sigue `mailto:`). **Altera la apariencia:** sí — hoy todo mensaje es color menta; un estado de
error necesitaría un color distinto. Pregunta: ¿qué color para error? (un rojo/coral típico
rompe con la paleta lavanda/menta del sitio; una alternativa es un tono cálido más suave, p. ej.
el mismo `--lavender` con un ícono de alerta en vez de cambiar el color).

## F3.2 — Fuentes alojadas (Manrope y DM Mono)

**Estado medido:** se cargan desde Google Fonts (`fonts.googleapis.com` + 2 archivos `.woff2` de
`fonts.gstatic.com`), con `display=swap` ya en la URL y `preconnect` ya presente. Red observada:
1 CSS externo + 2 `.woff2` (los pesos realmente usados en la carga inicial; el resto de pesos
declarados en la URL se piden bajo demanda).
**Cambio propuesto:** descargar los `.woff2` a `public/fonts/`, declarar `@font-face` local con
`font-display: swap` y precargar el peso principal; quitar las etiquetas de Google Fonts.
**Altera la apariencia:** no (misma tipografía, mismos pesos) — es un cambio de origen/rendimiento
y privacidad, no visual. No requiere confirmación de apariencia, solo confirmar qué pesos alojar
(¿los 5 de Manrope y 2 de DM Mono declarados hoy, o solo los que el CSS usa realmente? puedo
auditarlo).

## F3.3 — Fondo de ruido ligero

**Estado medido:** `body::before` usa un SVG inline con filtro `feTurbulence` (recalculado por el
navegador en cada pintado), `opacity: .16` combinada con la opacidad interna del filtro (`.20`).
**Cambio propuesto:** sustituir por una textura estática pequeña (PNG/SVG pregenerado, sin
`feTurbulence`) con el mismo `opacity` aproximado.
**Altera la apariencia:** sí, levemente — el patrón de grano actual es procedural (distinto en
cada renderizado del filtro) y el nuevo sería una textura fija; el aspecto general (grano sutil,
misma opacidad) se mantiene pero el patrón exacto no será idéntico. Pregunta: ¿aceptas ese cambio
sutil en el grano a cambio de menos cómputo en el navegador?

## F3.4 — Accesibilidad

**Estado medido:**
- Sin enlace "Saltar al contenido".
- Contraste (fórmula WCAG, contra `--bg` `#0b0a10`): `--muted` 7.55:1 (cumple AA); `--subtle`
  3.81:1 (no cumple AA para texto normal, pero hoy no se usa en ningún selector). Otros grises
  del diseño: `.nav-links a` 9.17:1 (ok), `.field label` 9.37:1 (ok), `.project-tags span` 6.64:1
  (ok), `.form-note` (texto de 0.9rem) 4.15:1 (no cumple AA), `.project-index` (texto de 1rem,
  índice decorativo "01 — 03") 3.34:1 (no cumple AA), placeholder de los campos 3.03:1 (exento por
  WCAG, los placeholders no son contenido).
- Foco visible: solo los campos del formulario quitan el `outline` nativo (`outline: 0`) y lo
  sustituyen por un cambio de color de borde inferior; en el resto del sitio ningún CSS propio
  quita el foco, así que depende del anillo de foco nativo del navegador.
- Objetivos táctiles: `menu-toggle` 42×42 px (bajo el mínimo de 44 px); enlaces del menú móvil
  abierto 46-47 px de alto (cumplen); botón "Enviar mensaje" 49 px de alto (cumple); `.back-top`
  solo 12 px de alto visible (bajo 44 px).
**Cambios propuestos (alteran la apariencia, piden confirmación):**
1. Agrandar `.menu-toggle` a 44×44 px (+2 px por lado).
2. Aclarar el gris de `.form-note` y `.project-index` lo suficiente para cumplir AA (cambia el
   tono de esos dos textos, visualmente sutil).
3. Agrandar el área clicable de `.back-top` con padding invisible, sin agrandar el texto visible
   (no altera la apariencia).
4. Añadir "Saltar al contenido": oculto hasta recibir foco por teclado, visible solo entonces (no
   altera la apariencia en uso normal con mouse/táctil).

## F3.5 — Navegación

**Estado medido:** el menú móvil ya es accesible desde FASE 1 (`aria-expanded`, cierre con
Escape y con clic en un enlace, el foco vuelve al botón al cerrar) — no es un pendiente real de
esta fase. No existe indicador de sección activa en la navegación de escritorio (ningún
`aria-current` ni clase de estado).
**Cambio propuesto:** marcar el enlace de la sección visible (reutilizando un
`IntersectionObserver`, igual al que ya usa `.reveal`), con el mismo subrayado que hoy solo
aparece en `:hover`, aplicado de forma persistente mientras esa sección está en pantalla.
**Altera la apariencia:** sí — un enlace del menú se verá subrayado según el scroll, cosa que hoy
no pasa. Pregunta: ¿el mismo subrayado de `:hover` te sirve, o prefieres otro tratamiento (color,
peso de fuente)?

## F3.6 — Proyectos: tarjetas

**Estado medido:** ya tienen etiquetas de tecnología y un enlace de llamada a la acción (hoy
apunta a `#contacto` porque `enlace` es `null` en los 3 proyectos). Ninguna tiene imagen (son
maquetas hechas en CSS). AgenderCMS no tiene enlace por no estar publicado; los otros dos son de
la empresa del usuario y nunca llevarán enlace, solo imagen cuando se entregue (F2.3).
**Cambio propuesto:** dejar un espacio reservado para imagen (oculto mientras no haya ninguna) en
cada tarjeta, listo para cuando lleguen las imágenes autorizadas.
**Altera la apariencia:** no, mientras no haya ninguna imagen real (las maquetas CSS actuales se
mantienen sin cambios).

## F3.7 — Rendimiento

**Estado medido:** 0 etiquetas `<img>` en el sitio (todo el contenido visual son CSS/SVG). Únicos
recursos externos: las 2 fuentes (`.woff2`) y el CSS del sitio (ya cacheado con 304). El único
`<script>` es `type="module"` al final de `<body>`, que ya se difiere de forma nativa y no
bloquea el renderizado.
**Cambio propuesto:** ninguno necesario todavía — se cubre junto con F3.2 (fuentes) y cuando
lleguen las imágenes de F2.3/F3.6 (con `loading="lazy"` y dimensiones explícitas).
**Altera la apariencia:** no.

## F3.8 — Móvil: desbordes a 360/390/768/1280 px

**Estado medido:** `document.documentElement.scrollWidth` excede a `clientWidth` en los 4 anchos
por un margen casi idéntico: 360 px → 470 (110 px de más); 390 px → 501 (111 px); 768 px → 863
(110 px); 1280 px → 1375 (110 px). En los 4 casos `body { overflow-x: hidden }` ya oculta
cualquier barra de scroll horizontal — no hay scroll horizontal real ni contenido visualmente
recortado. Se confirmó que el mismo desfase exacto (110-111 px) existe también en
`template-ux/index.html` sin modificar: es un rasgo preexistente del diseño original, no
introducido por la migración (FASE 1).
**Causa identificada:** los anillos decorativos del Hero (`.orbit`, hasta 51rem/510 px de ancho
fijo) y el cursor personalizado (`.cursor-ring`, aparcado en `-100px` hasta el primer movimiento
del mouse) son más anchos que su contenedor (`.hero-art`) y no están recortados por ningún
`overflow: hidden` intermedio — solo lo tiene `body`, y esa propiedad evita el scroll visible pero
no corrige la medida `scrollWidth` del documento.
**Cambios propuestos:**
1. **Sin riesgo de apariencia:** añadir `overflow-x: hidden` también a `html` (hoy solo está en
   `body`). No cambia nada visible — es el mismo recorte que ya existe hoy, aplicado un nivel más
   arriba — y corrige la métrica de `scrollWidth`.
2. **Con riesgo de apariencia (pide confirmación):** además, recortar `.hero`/`.hero-art` con su
   propio `overflow: hidden` para que el ancho fantasma desaparezca del todo. Riesgo: el anillo
   `.orbit.two` (el más ancho) podría recortarse levemente en su extremo derecho; habría que
   revisarlo visualmente tras el cambio antes de darlo por bueno.

## Pendiente de confirmación antes de implementar

Antes de tocar código de FASE 3 hace falta que el usuario responda estas preguntas (una por
punto con impacto visual): color de error del formulario (F3.1), aceptar el cambio sutil de
patrón del fondo de ruido (F3.3), confirmar los dos cambios de contraste y el tamaño del botón de
menú (F3.4), estilo del indicador de sección activa (F3.5), y si además de la corrección sin
riesgo quiere la corrección con riesgo visual del desbordamiento del Hero (F3.8).

## Decisiones del usuario (Telegram, 2026-12-30, msg 462)

1. F3.1: coral suave y apagado para error, con ícono de alerta y prefijo "Error:"; verificar AA.
2. F3.3: acepta el grano estático más ligero.
3. F3.4: aplicar los dos ajustes de contraste y el botón de menú a 44px.
4. F3.5: mismo subrayado del hover pero fijo, más `aria-current="true"`.
5. F3.8: solo corregir la métrica del desborde, sin recortar el Hero ni el anillo.

## Implementación y verificación (2026-12-31)

- **F3.1:** `.form-status` ahora tiene 3 estados vía `data-state` (`sending`/`success`/`error`),
  controlados desde `contact-form.js`. Error usa `--error: #e0b0a0` (coral suave) con ícono `⚠`
  (`::before`) y el texto antepone "Error:". Contraste `#e0b0a0` vs `--bg` `#0b0a10` = **10.22:1**
  (supera AA y AAA). Envío sigue siendo `mailto:` (sin tocar FASE 5); se agrega un estado
  "sending" de 400 ms antes de abrir el cliente de correo, solo para mostrar el diseño del estado
  intermedio.
- **F3.2:** Manrope (variable, 400–800) y DM Mono (400 y 500) alojadas en `public/fonts/*.woff2`
  (3 archivos, subconjunto "latin" que cubre el español), declaradas en `global.css` con
  `font-display: swap`; se quitaron las etiquetas de Google Fonts de `BaseLayout.astro` y se
  añadió `<link rel="preload">` para el peso principal (Manrope).
- **F3.3:** `body::before` reemplaza el filtro `feTurbulence` por un patrón fijo de puntos (SVG
  estático, sin recálculo en cada pintado), mismo `opacity: .16`.
- **F3.4:** enlace "Saltar al contenido" (oculto hasta recibir foco, `top: -8rem` → `1.6rem`);
  `.menu-toggle` a 44×44 px; `.back-top` con padding+margen negativo para ampliar su área
  clicable sin mover el texto visible; `.form-note` `#777082→#8d8697` (4.15:1 → 5.62:1) y
  `.project-index` `#696174→#827a90` (3.34:1 → 4.82:1), ambos ahora cumplen AA.
- **F3.5:** `src/scripts/nav-active.js` (nuevo) marca con `IntersectionObserver` el enlace de la
  sección visible: añade clase `.active` (mismo subrayado que `:hover`, ya existente en
  `header.css`) y `aria-current="true"`; se retira de los demás enlaces.
- **F3.6:** `Proyecto.imagen: string | null` añadido a `src/data/projects.ts` (los 3 en `null`);
  `Projects.astro` usa la maqueta CSS mientras no haya imagen — sin cambio visual hoy.
- **F3.7:** sin cambios adicionales (cubierto por F3.2); sigue sin haber `<img>` en el sitio.
- **F3.8:** `html { overflow-x: hidden }` añadido en `global.css` (antes solo estaba en `body`).
  No se tocó `.hero`/`.hero-art` ni el anillo `.orbit`, como pidió el usuario.

### Medición final (sin desbordes)

`document.documentElement.scrollWidth` vs `clientWidth`, antes → después:

| Ancho | Antes | Después |
|---|---|---|
| 360 px | 470 (110 de más) | **360 (0)** |
| 390 px | 501 (111 de más) | **390 (0)** |
| 768 px | 863 (110 de más) | **753 (0)** |
| 1280 px | 1375 (110 de más) | **1265 (0)** |

### Qué cambió visualmente (para que el usuario lo revise)

- Botón de menú móvil ligeramente más grande (42→44 px).
- Enlace de la sección visible ahora queda subrayado en el menú de escritorio mientras se hace
  scroll (antes solo al pasar el mouse).
- Mensaje de error del formulario ahora se ve en un tono coral suave con un ícono de alerta y el
  texto empieza con "Error:" (antes todo mensaje era color menta); también aparece un mensaje
  breve "Preparando tu mensaje…" antes de abrir el correo.
- El grano de fondo es ahora un patrón de puntos fijo en vez del ruido animado/procedural
  (mismo nivel de opacidad, patrón ligeramente distinto).
- Dos textos pequeños (nota del formulario y el índice "01 — 03" de los proyectos) se ven un poco
  más claros.
- El resto (tipografías, maquetas de proyecto, Hero, layout general) es visualmente idéntico a
  FASE 1/2.

### Verificación

`astro check` → 0 errores; `npm run build` → sin avisos; `semgrep --config=auto` sobre
`src/scripts src/components src/layouts src/data src/styles` → 0 hallazgos; Chrome DevTools:
0 px de desborde en 360/390/768/1280, fuentes servidas desde `localhost` (sin peticiones a
`fonts.googleapis.com`), formulario de error con contraste 10.22:1, indicador de sección activa
funcional (`aria-current="true"` se mueve correctamente al hacer scroll), skip-link confirmado en
`top: -80px` oculto y `top: 16px` al recibir foco, sin errores de consola.
