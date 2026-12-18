# ADR 0001 — Sitio estático HTML/CSS/JS sin paso de build

- Estado: aceptado
- Fecha: 2026-12-18

## Contexto
El objetivo es conseguir clientes con un sitio que se pueda publicar hoy, gratis, y mantener una sola persona. El contenido cambia poco (proyectos, servicios).

## Decisión
HTML + CSS + JavaScript vanilla, sin framework ni bundler. Los proyectos viven como datos en `js/projects.js` y `js/main.js` los renderiza.

## Alternativas consideradas
- **Astro** (ya usado en Pragmático): mejor para blog/multi-página, pero agrega Node y build para un sitio de una página.
- **Next.js/React**: excesivo; peor rendimiento sin beneficio para este caso.

## Consecuencias
- (+) Se publica en GitHub Pages/Netlify arrastrando la carpeta; carga instantánea; cero dependencias que actualizar.
- (+) Agregar un proyecto = agregar un objeto en `projects.js`.
- (−) Si se agrega blog o multi-idioma, migrar a Astro (nuevo ADR).
