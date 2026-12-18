# Portafolio · Isaac Rodríguez (BIA)

Sitio de una página para conseguir clientes de automatización con IA en Costa Rica.

**En vivo:** https://isaacrz.github.io/portafolio/ (GitHub Pages, rama `master`; cada push lo actualiza)
Spec: [SPEC.md](SPEC.md) · Decisiones: [docs/adr/](docs/adr/)

## Levantar en local
```bash
python -m http.server 8080
# abrir http://localhost:8080
```
No hay paso de build ni dependencias (ver ADR 0001).

## Estructura
| Archivo | Qué hace |
|---|---|
| `index.html` | Página completa (secciones, SEO, JSON-LD) |
| `css/styles.css` | Estilos; variables de marca al inicio |
| `js/projects.js` | **Datos de los proyectos**: editá aquí para agregar/cambiar |
| `js/main.js` | Filtros, modal, calculadora, WhatsApp, animaciones |
| `.claude/agents/senior-prompt-engineer.md` | Agente de Claude Code para copy, prompts y prospección |

## Agregar un proyecto
Agregá un objeto a `window.PROJECTS` en `js/projects.js` con: `id, title, subtitle, category, year, status, stack[], summary, problem, solution[], human, metrics[]`. Respetá las reglas de contenido de la SPEC (nada inventado).

## Publicar gratis
- **GitHub Pages:** subir el repo → Settings → Pages → rama `master`, carpeta `/`.
- **Netlify Drop:** arrastrar la carpeta a app.netlify.com/drop.

## Seguridad
Sin backend, sin formularios, sin secretos. Todo el contenido dinámico se escapa antes de insertarse (`esc()` en `main.js`). Enlaces externos con `rel="noopener"`.
