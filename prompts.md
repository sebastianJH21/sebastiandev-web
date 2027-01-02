# prompts.md — sebastiandev-web

Registro de cada prompt nuevo del usuario, en orden. Este archivo no se creó en la FASE 0 (hueco
detectado durante la FASE 1); empieza a registrar desde aquí en adelante.

## 2026-12-30 — Telegram

> Fusiona modulo/base en develop (autorizado) y sigue con la FASE 1 (módulo migracion). Rama
> modulo/migracion desde develop. Paridad visual con template-ux (mediciones de texto en 390 y
> 1280 px), formulario con mailto: por ahora. Sigue tu ciclo SDD. Al terminar detente, sin pasar
> a la FASE 2. Reporte final por punto.

## 2026-12-30 — Telegram (msg 451)

> Aprobado. Fusiona modulo/migracion en develop (autorizado) y sigue con la FASE 2 (módulo
> contenido). Antes de tocar datos reales, dime qué necesitas de mí: correo de contacto, redes y
> proyectos autorizados. Mientras no los tenga, usa marcadores claros y estados vacíos. Al
> terminar detente. Reporte final por punto.

## 2026-12-30 — Telegram (msg 456)

> Aprobado el contenido. Fusiona modulo/contenido en develop (autorizado).
>
> Ajuste de datos: el proyecto se llama AgenderCMS (no PsicoCMS); renómbralo y déjalo sin enlace
> por ahora, porque aún no está publicado. Los otros proyectos son de la empresa donde trabajo y
> no se pueden publicar como tal: quedan sin enlace y, cuando yo las entregue, solo con imagen. No
> inventes enlaces ni capturas.
>
> Anota en project-map.md un apartado "Pendientes del usuario" con: correo de contacto real,
> redes sociales, enlace de AgenderCMS cuando esté publicado, y las imágenes de los proyectos de
> empresa. Regla: no se despliega a producción (FASE 6) mientras el correo siga siendo el
> marcador TU_CORREO@DOMINIO.COM; avísame si llegamos a ese punto sin él.
>
> Sigue con la FASE 3 (módulo mejoras-diseno), rama modulo/mejoras-diseno desde develop. Primero
> lista el estado medido actual de cada uno de los 8 puntos y dime qué cambio altera la apariencia
> antes de aplicarlo. Sigue tu ciclo SDD. Al terminar detente. Reporte final por punto.

## 2026-12-31 — Telegram (msg 462)

> Decisiones FASE 3:
> 1. Error del formulario: coral suave y apagado (que combine con la paleta oscura), con ícono de
>    alerta y prefijo "Error:"; no rojo puro. Verifica contraste AA.
> 2. Ruido: acepto el grano estático más ligero.
> 3. Contraste y botón de menú: aplica ambos (aclarar los 2 grises, botón de menú a 44px).
> 4. Sección activa: mismo subrayado del hover pero fijo, más aria-current="true" en el enlace.
> 5. Hero: corrige solo la métrica del desborde, sin recortar el Hero ni tocar el anillo.
>
> Implementa la FASE 3 completa y al terminar mide a 360, 390, 768 y 1280 px (sin desbordes) y
> dime qué cambió visualmente para que yo lo revise. Detente antes de fusionar. Reporte final por
> punto.

## 2026-12-31 — Telegram (msg 465)

> Antes de seguir con la FASE 4: levanta el sitio en local (npm run dev, host accesible para el
> túnel) y expónlo por el túnel de ngrok como hacemos con AgenderCMS. Dime la URL pública para
> probar FASE 3. No avances a SEO ni fusiones hasta que yo confirme. Si el túnel ya está
> configurado para otro proyecto, no lo toques: usa el mismo método sin interrumpir la sesión de
> AgenderCMS. Si Astro bloquea el host del túnel (allowedHosts), ajusta solo la configuración de
> desarrollo. Reporte corto.

## 2026-12-31 — Telegram (msg 468)

> Ajuste dentro de la FASE 3 (misma rama modulo/mejoras-diseno, antes de fusionar): reemplaza el
> fondo de puntos estático por un campo de partículas tipo espacio dibujado en un canvas fijo
> detrás del contenido (pointer-events: none, sin afectar layout).
> - 3 capas de profundidad (tamaño, velocidad y opacidad distintos), deriva lenta continua y
>   parpadeo suave en algunas. Colores de la paleta (lavanda, menta, blanco) con baja opacidad; el
>   contraste del texto no debe empeorar (verifícalo).
> - Parallax leve con el puntero solo con puntero fino.
> - Cantidad de partículas proporcional al área de la ventana (menos en móvil), devicePixelRatio
>   limitado a 2, requestAnimationFrame, pausa con document.hidden, inicio tras la carga
>   (requestIdleCallback o similar) para no afectar LCP/INP.
> - prefers-reduced-motion: dibujo estático, sin animación.
> - JS nativo en src/scripts/, sin librerías, sin innerHTML. Si el canvas no carga, el fondo sigue
>   siendo el degradado base.
> - Mide: Lighthouse móvil antes y después (rendimiento, CLS, TBT), 0px de desborde en
>   360/390/768/1280 y uso de CPU razonable. Si el rendimiento baja de forma notable, reduce
>   partículas.
>
> Dime qué cambió visualmente. Levanta el local por el túnel para probar. No fusiones hasta que
> yo confirme. Reporte final por punto.

## 2026-12-31 — Mensaje 471 (Telegram)

> Aprobado FASE 3 con el fondo de partículas. Fusiona modulo/mejoras-diseno en develop
> (autorizado) y sigue con la FASE 4 (módulo seo), rama modulo/seo desde develop.
>
> Empieza solo por la estrategia: investiga con fuentes actuales (documentación de Google Search
> Central) y deja docs/seo.md con público objetivo, intención de búsqueda, palabras clave
> principales y secundarias, qué página ataca cada una, y la lista propuesta de páginas de
> servicio y casos de estudio. No inventes volúmenes de búsqueda; si no puedes verificarlos,
> dilo.
> Implementa de inmediato solo lo técnico que no depende de esa aprobación: metadatos únicos por
> página, canónicas, Open Graph y Twitter Card, JSON-LD validado, sitemap.xml, robots.txt,
> favicon y manifiesto, 404 propia, página de privacidad, Core Web Vitals medidos en móvil. NO
> crees páginas de servicio, casos de estudio ni blog hasta que yo apruebe la lista de
> docs/seo.md. Los proyectos de empresa no se publican con detalle. Cuando tengas la estrategia
> lista, detente y envíamela para aprobarla. Reporte final por punto.

## 2026-12-31 — Mensaje 475 (Telegram)

> Aprobado docs/seo.md con ajustes. Lee docs/hechos-verificados.md: es la ÚNICA fuente permitida
> para afirmaciones sobre experiencia, tecnologías y servicios; respeta su lista "NO publicar".
> 1. Crea las 4 páginas de servicio propuestas. Texto original y útil, redactado solo con esos
>    hechos. No inventes años de experiencia, clientes, plazos, precios ni plataformas. Lo que
>    necesite mi confirmación va en specs/ como "por confirmar" y no se publica como hecho. Cada
>    página: h1 propio, secciones h2, qué incluye, cómo se trabaja (proceso real del sitio),
>    preguntas frecuentes SOLO si son reales y visibles, llamada a la acción a #contacto,
>    enlazado interno y JSON-LD Service/BreadcrumbList validado.
> 2. SEO local: usa Medellín, Antioquia, Colombia en título, descripción, h1 donde sea natural y
>    en el JSON-LD (areaServed / address con ciudad, sin dirección exacta). Sin repetir la
>    palabra de forma forzada.
> 3. AgenderCMS: sin página de caso de estudio; solo tarjeta con enlace a agendercms.com cuando
>    yo lo indique. Dashboard de visitas y ColmedStatus: sin páginas.
> 4. Prepara la estructura de blog (listado, categorías, RSS) sin artículos; no generes
>    contenido de relleno.
> 5. Actualiza sitemap y navegación. Mide de nuevo Core Web Vitals y desbordes a
>    360/390/768/1280 px.
> Sigue tu ciclo SDD. Detente antes de fusionar. Levanta el local por el túnel para que revise
> los textos. Reporte final por punto.

## 2026-12-31 — Mensaje 484 (Telegram)

> Ajuste de UX (misma rama modulo/seo), además de la corrección de navegación:
> 1. Tarjetas de servicio del inicio: toda la tarjeta es clicable y lleva a la página del
>    servicio (un solo enlace por tarjeta, sin enlaces anidados; patrón de enlace extendido con
>    ::after, o la tarjeta como <a>). Conserva "Ver servicio →" pero como indicador visual
>    dentro de la tarjeta, más visible (contraste AA), con estados hover, focus-visible y activo
>    claros, cursor pointer, y un nombre accesible que diga el servicio. Que se note que es
>    pulsable también en móvil (sin depender del hover).
> 2. Página de cada servicio, sección "Otros servicios": sustituye los enlaces de texto por
>    tarjetas con el mismo estilo y componente que las del inicio (reutiliza el componente, no
>    copies el marcado): ícono, título y descripción corta; toda la tarjeta clicable hacia ese
>    servicio. Cuadrícula responsive (3 columnas en escritorio, 1 en móvil), sin desbordes a
>    360/390/768/1280 px.
> 3. Este patrón (tarjeta completa clicable con indicador) aplica también a las tarjetas de
>    /servicios (el hub) y a cualquier otra tarjeta que lleve a otra página, ahora o después.
>    Añádelo a CLAUDE.md del proyecto como regla: "Toda tarjeta que lleva a otra página es
>    clicable en su totalidad y tiene indicador visible, en un solo componente reutilizable."
> 4. Verifica con el rastreo de enlaces y mide el área clicable y el contraste. Indica el
>    recorrido de clics. Reporte final por punto.

## 2027-01-01 — Mensaje 490 (Telegram)

> Ajustes de textos (misma rama modulo/seo), según mi revisión. Tu fuente de hechos sigue siendo
> docs/hechos-verificados.md; actualízalo con estas decisiones mías (yo soy la fuente): quitar C#
> de las tecnologías mencionadas; no mencionar ventas ni sistemas de parqueadero; añadir que uso
> Astro y Laravel.
> 1. Tono general en TODAS las páginas de servicio y en las tarjetas del inicio: escribe como un
>    profesional senior que habla de resultados y de los problemas que resuelve para el cliente,
>    no como una lista de herramientas. Evita nombres de tecnologías salvo donde aporten al
>    cliente, y como mucho una frase corta, nunca viñetas con herramientas. No uses jerga
>    operativa (Systemd, Composer, PHP-FPM, Bootstrap, etc.). Añade esta regla a CLAUDE.md del
>    proyecto.
> 2. Sitios web: enfoque conceptual (sitios rápidos, claros, pensados para que el visitante te
>    contacte y para aparecer en buscadores; a medida, sin plantillas genéricas; puesta en
>    producción). Quita Bootstrap y Tailwind. Una sola frase de tecnologías: Astro para sitios de
>    contenido y Laravel cuando el sitio necesita un panel administrable.
> 3. Aplicaciones a medida: quita C#, y quita toda mención a ventas, inventarios de ventas y
>    sistemas de parqueadero. Habla de digitalizar procesos, paneles administrativos, centralizar
>    información, automatización y reportes, de forma conceptual. Mantén solo ejemplos que yo no
>    haya desmentido (agendas y citas, gestión de solicitudes con control de estados).
> 4. Infraestructura: sin lista de tecnologías ni herramientas. Escríbelo con autoridad y en
>    términos de lo que obtiene el cliente, usando solo hechos del archivo (configuración de
>    servidores, publicación de aplicaciones, diagnóstico de problemas en producción). No inventes
>    garantías, respaldos, monitoreo ni disponibilidad.
> 5. La frase "desde Medellín, Antioquia, Colombia, con clientes en el país y de forma remota en
>    Latinoamérica" sale de las páginas de servicio. Menciónala una sola vez, donde mejor encaje en
>    el inicio (Sobre mí o el bloque principal). Conserva "Medellín" en los title y description y
>    en el JSON-LD para el SEO local.
> 6. Tiendas en línea: no la toques hasta que yo decida si el servicio se queda; avísame en tu
>    reporte qué archivos y enlaces dependen de ella (tarjeta del inicio, hub, menú, pie, sitemap)
>    para quitarla de una vez si decido eliminarla.
> 7. Revisa también el resto del sitio (inicio, tarjetas, metadatos y JSON-LD) y quita lo que
>    contradiga estas decisiones. Rastreo de enlaces, desbordes a 390 y 1280 px. Reporte final por
>    punto.

## 2027-01-01 — Mensaje 493 (Telegram)

> Aprobado el reporte anterior (df932d0). Siguiente ronda en la misma rama modulo/seo. Sigue tu
> ciclo SDD y la regla de Criterio de producto (recorrido de clics, descubribilidad, estados
> vacíos, impacto cruzado).
> 1. Tiendas en línea: retira el servicio por ahora (no lo ofrezco hasta tener un caso real con
>    pagos integrados). Quita la página /servicios/tiendas-en-linea, la tarjeta del inicio y de
>    "otros servicios", la entrada del hub y del sitemap, y las menciones en CLAUDE.md,
>    docs/seo.md, docs/hechos-verificados.md y specs. Quedan 3 servicios: Sitios web, Aplicaciones
>    a medida e Infraestructura. Ajusta los grids del inicio, del hub y de "otros servicios" a 3
>    (y a 2 en "otros") sin huecos ni desbordes. Anótalo en docs/seo.md como "fuera de alcance por
>    ahora; se añade cuando haya un caso real".
> 2. Proyectos del inicio: 3 tarjetas. AgenderCMS: sin enlace por ahora, descripción de lo que
>    resuelve, sin inventar cifras. "Plataforma de gestión de tickets y tareas" y "Dashboard de
>    visitas con millones de registros": redacta cada una de forma conceptual (qué problema
>    resuelve, qué aporta), con el contexto "desarrollado en un entorno empresarial en Colombia".
>    NO nombres la empresa, clientes, repositorios ni datos internos. Usa solo cifras de
>    docs/hechos-verificados.md ("millones de filas" está confirmado por mí para el dashboard).
>    Las dos de entorno empresarial llevarán imagen con datos ficticios que entregaré yo. Deja el
>    campo de imagen preparado, con espacio reservado que no rompa el diseño ni cause
>    desplazamiento (CLS 0); sin imagen, la tarjeta se ve bien. Toda tarjeta de proyecto que lleve
>    a otra página sigue la regla de tarjeta completa clicable; las que no tienen enlace no deben
>    parecer enlaces.
> 3. "Sobre mí" (About.astro), tecnologías: quita WooCommerce (depende del servicio retirado) y
>    añade Astro. WordPress, Joomla y Next.js no figuran en mi CV: déjalos marcados "por
>    confirmar" en specs y no cambies su estado hasta que yo te lo indique.
> 4. Actualiza docs/hechos-verificados.md: los proyectos de práctica del CV (parqueadero, almacén
>    de misceláneas, inmobiliaria) no se publican; no se nombra la empresa; no se afirma
>    experiencia en tiendas en línea, ventas ni pasarelas de pago; sí se usan Astro y Laravel; C#
>    no se menciona.
> 5. Añade a project-map.md, en "Pendientes del usuario": imágenes saneadas (datos ficticios, sin
>    nombres de clientes, logos ni cifras reales) de la plataforma de tickets y del dashboard de
>    visitas; correo de contacto real; redes; enlace de AgenderCMS; decisión sobre
>    WordPress/Joomla/Next.js.
> 6. Revisa el resto del sitio (inicio, metadatos, JSON-LD, sitemap, hub, menú y pie) y quita
>    cualquier contradicción con estas decisiones y con los ajustes de tono ya hechos. No
>    reescribas lo que ya está aprobado.
> 7. Verificación: rastreo de enlaces (0 rotos, 0 huérfanas, sin secciones vacías enlazadas),
>    desbordes a 360/390/768/1280 px, CLS 0.00 y Core Web Vitals sin regresión. Indica el
>    recorrido de clics desde el inicio hasta cada servicio.
> Levanta el local por el túnel para que revise. No fusiones hasta que yo confirme. Reporte final
> por punto, con la lista de lo que queda pendiente de mí.

## 2027-01-02 — Mensaje 514 (Telegram)

> Los datos de contacto reales son:
> - Correo: sebastianjimenez2108@outlook.com
> - GitHub: https://github.com/sebastianJH21
> - LinkedIn: https://www.linkedin.com/in/sebastian-jimenez-ba6924318
>
> Primero, en una tarea pequeña (rama modulo/contenido, flujo completo con Revisor, QA y cola):
> reemplaza el placeholder TU_CORREO@DOMINIO.COM en todo el sitio (correo visible, enlaces mailto,
> JSON-LD) y deja CONTACT_EMAIL configurable por variable de entorno con ese valor por defecto.
> Quita la guarda que bloquea el envío por correo placeholder solo si ya no aplica. Añade GitHub y
> LinkedIn donde corresponda (pie, contacto, JSON-LD sameAs), con rel="noopener noreferrer" y
> target="_blank" solo en enlaces externos. No añadas otras redes. Actualiza
> docs/hechos-verificados.md y la lista "Pendientes del usuario" de project-map.md (quedan
> pendientes solo: enlace de AgenderCMS, imágenes saneadas de los dos proyectos empresariales y la
> decisión sobre WordPress/Joomla/Next.js).
>
> Luego continúa en este orden: FASE 7 (calidad), FASE 8 (panel-prep) y FASE 6 solo en modo
> preparación: deja lista la build estática, la guía paso a paso para mí en Hostinger (incluido qué
> hacer con el AI Builder del dominio principal, diciéndome exactamente qué pasos ejecuto yo) y la
> lista de verificación previa a publicar. No publiques ni toques el dominio. FASE 5 (contacto por
> API) sigue en "espera de decisión".
>
> Antes de empezar, confirma que no existe una ruta /blog sobrante: si existe, elimínala y quítala
> del sitemap.
>
> Reglas del flujo: pushes a modulo/* automáticos; no fusiones a develop sin mi "N ok". Si hay 5
> pendientes en la cola, detente y avísame. Anota cada tarea en docs/consumo.md. Al terminar cada
> fase, reporte por Telegram.
