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
