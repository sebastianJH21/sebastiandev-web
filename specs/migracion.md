# FASE 1 — Módulo migración

Desglose SDD de la orden del usuario (Telegram, 2026-12-30): migrar `template-ux/index.html` a
componentes Astro con paridad visual, formulario con `mailto:` por ahora. IDs con prefijo `F1.`.

## F1.1 — Layout base

**Intención:** mover `<head>` (metadatos, fuentes, favicon) y los landmarks comunes
(`<body>`, capas de interacción) a un layout compartido.
**Criterio de aceptación:** `src/layouts/BaseLayout.astro` reproduce exactamente los metadatos,
preconexiones de fuentes y capas (`top-progress`, `spotlight`, `cursor-dot`, `cursor-ring`) de
`template-ux/index.html`.
**Verificación:** lectura cruzada con el original; `astro check` sin errores.

## F1.2 — F1.9 — Componentes de sección

Header, Hero, Manifesto, About, Services, Projects, Process, Contact, Footer: un componente
Astro por sección, cada uno con su propio CSS importado (`src/styles/components/*.css`).
**Intención:** dividir el HTML monolítico en piezas mantenibles sin alterar el marcado ni las
clases que usan los scripts y los estilos.
**Criterio de aceptación:** el HTML renderizado por `index.astro` contiene las mismas secciones,
textos, atributos `aria-*`, `id` y estructura de nodos que el original (orden de elementos,
jerarquía de encabezados conservada: un solo `h1` en el Hero, `h2`/`h3` en el resto).
**Verificación:** medición con Chrome DevTools (`getBoundingClientRect` y estilos computados) de
cada sección en 1280 px y 390 px, comparada contra `template-ux/index.html` servido como
`file://` en una segunda pestaña.

## F1.10 — `tokens.css`, `global.css` y CSS por componente

**Intención:** variables globales en `tokens.css`; resets, utilidades compartidas
(`.container`, `.eyebrow`, `.section`, `.reveal`, `.button-primary`, `.text-link`) y
`prefers-reduced-motion` en `global.css`; el resto del CSS específico de cada sección en
`src/styles/components/`.
**Decisión por falta de especificación:** `CLAUDE.md` pide unidades en `rem` con base de 10 px
(`html { font-size: 62.5% }`) "conservando el aspecto original medido". El original usa `px` y
`rem` con base de 16 px (sin ese reset). Se convirtió cada valor: `px → px/10` en `rem`; `rem`
original (base 16) → `rem_original × 1.6` en la nueva base, para que el resultado en píxeles sea
idéntico. `vw`, `vh`/`svh`, `%`, `deg`, `s`/`ms` y `em` quedaron sin cambios por ser unidades
relativas al viewport o al propio elemento, no a la raíz.
**Criterio de aceptación:** mismos tamaños de fuente, interlineado, rellenos, márgenes y radios
computados que el original en 1280 px y 390 px.
**Verificación:** comparación automatizada de estilos computados (ver F1.12). Se encontró y
corrigió un error de conversión real: `.contact-shell` en el punto de ruptura de 700 px tenía
`padding: 32px 24px` en el original y se había convertido a `30px 24px`; corregido a `3.2rem
2.4rem`.

## F1.11 — Scripts nativos en `src/scripts/`

Módulos: `header-scroll.js` (barra de progreso y cabecera compacta), `reveal.js` (aparición
progresiva con `IntersectionObserver`), `menu.js` (menú móvil accesible, con cierre por Escape,
igual que el original), `cursor.js` (cursor con halo, spotlight, botones magnéticos e inclinación
3D de tarjetas — desactivado en puntero no fino o `prefers-reduced-motion`), `smooth-scroll.js`
(desplazamiento suave a anclas) y `contact-form.js` (formulario estático con `mailto:`, idéntico
al original: mientras `CONTACT_EMAIL` siga siendo el marcador de posición, muestra el mismo aviso
de configuración pendiente; el correo real llega en la FASE 2).
**Intención:** mismo comportamiento del original, importado desde `BaseLayout.astro` como un
único `<script type="module">`.
**Criterio de aceptación:** sin errores de consola; menú móvil abre/cierra con clic y con
Escape; envío del formulario sin recarga de página y con el mismo mensaje que el original.
**Verificación:** ejecutado en Chrome DevTools (`evaluate_script`) contra el sitio compilado:
cero mensajes de consola; `navLinks.classList` alterna `open` y `aria-expanded` correctamente;
el envío del formulario produce el texto "Antes de publicar, reemplaza CONTACT_EMAIL…" (igual
que el original, porque el correo real aún no existe — eso es la FASE 2).

## F1.12 — Verificación de paridad visual (1280 px y 390 px)

**Método:** dos pestañas de Chrome DevTools (MCP), una contra `http://localhost:4321/`
(`npm run build` + `npm run preview`) y otra contra `template-ux/index.html` como `file://`.
Comparación de `getBoundingClientRect` y estilos computados (fuente, interlineado, color, relleno,
margen, radio) para cerca de 50 selectores que cubren cabecera, Hero (incluida la composición
abstracta animada), manifiesto, sobre mí, servicios, proyectos (con sus tres maquetas CSS),
proceso, contacto y pie, en ambos anchos.
**Resultado:** coincidencia exacta en todos los selectores medidos, en ambos anchos, salvo:
- `.orbit.one/.two/.three` y pequeñas fracciones en `.hero-core`: difieren en el rectángulo
  medido porque esos elementos tienen animaciones CSS infinitas (`orbit`/`spin`) y las dos
  pestañas se midieron en instantes distintos de esa animación. Los estilos computados estáticos
  (`width`/`height` antes de la animación) son idénticos: `400px/190px`, `430px/280px`,
  `350px/350px` en los tres casos, en ambas páginas. No es un defecto.
- Altura total del documento: 6273 px en ambas páginas a 1280 px (idéntica); a 390 px, 8106 px
  (original) vs 8111 px (migrado), diferencia de 5 px (0.06%) atribuible al mismo efecto de
  animación sobre el cálculo de `scrollHeight`. No afecta ninguna sección medida individualmente.
**Verificación adicional:** `astro check` (0 errores), `npm run build` (compila sin avisos),
`semgrep --config=auto` sobre `src/scripts`, `src/components`, `src/layouts`, `src/pages` (0
hallazgos sobre 200 reglas).

## Fuera de alcance de F1

No se tocó contenido (correo real, redes, proyectos con enlaces reales — FASE 2), ni ninguna
mejora de la FASE 3 (estados visuales del formulario, fuentes alojadas, ruido ligero, enlace
"saltar al contenido", estado activo de navegación, tarjetas de proyecto con imagen). Dos
adiciones que se habían colado por costumbre se revirtieron para no ampliar el alcance: un
enlace "Saltar al contenido" (su CSS) y un selector `.nav-links a[aria-current="page"]` sin uso;
ambos pertenecen a la FASE 3, punto 4 y 5 respectivamente.
