# CLAUDE.md — portafolio

Sitio estático de portafolio para conseguir clientes de BIA (automatización con IA, Costa Rica).

- **Fuente de verdad:** `SPEC.md`. Leerla antes de cambiar contenido o estructura.
- **Decisiones:** `docs/adr/`. Cambio de stack → nuevo ADR.
- **Copy, prompts y prospección:** delegar al agente `senior-prompt-engineer` (`.claude/agents/`).
- **Reglas de contenido:** nada inventado (BIA pre-revenue, VUCE piloto), sin datos de clientes, sin mencionar conflictos laborales, nombrar Claude Code al hablar de IA asistida.
- **Levantar:** `python -m http.server 8080`.
- **Verificar antes de commit:** abrir en 375px y 1280px, probar filtros, modal (Esc y clic afuera), calculadora y enlaces de WhatsApp.
