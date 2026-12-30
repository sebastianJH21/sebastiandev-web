# Backlog de seguridad — sebastiandev-web

Hallazgos fuera del alcance de la tarea que los detectó. Se corrigen cuando el usuario pida
atender el backlog.

- [ ] `package.json` (dependencia transitiva de `astro`) — `css-what`/`css-select`/`svgo`/
  `domutils` vulnerables a agotamiento de CPU/pila con documentos muy anidados (`npm audit`,
  2026-12-29). Solo se usan en el pipeline interno de optimización de SVG de Astro durante
  `build`, sobre assets propios, no sobre entrada externa. El único *fix* que ofrece
  `npm audit fix --force` es degradar `astro` de 7.5.5 a 5.15.9 (cambio incompatible, contradice
  "última versión estable" de `CLAUDE.md`): pendiente de que el mantenedor de Astro publique un
  parche en la rama 7.x, o de autorización explícita para degradar.
