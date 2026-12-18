# SPEC — Portafolio web de Isaac Rodríguez (BIA)

Fuente de verdad del sitio. Si algo del sitio contradice esta spec, gana la spec.

## Objetivo
Conseguir clientes (pymes de Costa Rica) **solo con el sitio**: que un dueño de negocio entienda en < 30 s qué resuelvo, vea evidencia real y me escriba por WhatsApp para pedir el piloto gratuito.

## Público
Dueños de negocios de servicios (barberías, talleres, salones, clínicas pequeñas) y empresas con trámites/papeleo repetitivo (logística, aduanas, contabilidad). Idioma: español de Costa Rica.

## Requisitos
| ID | Requisito | Criterio de aceptación |
|----|-----------|------------------------|
| R1 | Hero con propuesta de valor y CTA | CTA a WhatsApp visible sin scroll en móvil 375px |
| R2 | Servicios (3 máx.) | Cada uno dice problema → qué se automatiza → resultado esperado |
| R3 | Proyectos filtrables | Filtros por categoría; cada tarjeta abre un detalle (modal) con problema, solución, stack, estado |
| R3.1 | Visual por proyecto | Cada proyecto tiene una ilustración SVG en `assets/projects/` rotulada "Ilustración". Capturas reales solo si no muestran datos de clientes ni portales gubernamentales |
| R4 | "Cómo trabajo" | Los 4 principios: spec primero, tests, humano en lo crítico, nada inventado |
| R5 | Calculadora interactiva | El visitante mete SUS números; resultado rotulado como estimación |
| R6 | Oferta piloto | Piloto gratuito de 2 semanas, pasos claros |
| R7 | Contacto | WhatsApp con mensaje prellenado, email, LinkedIn, GitHub |
| R8 | Accesible y rápido | Sin dependencias externas de JS; respeta `prefers-reduced-motion`; navegable con teclado; modal cierra con Esc |
| R9 | SEO básico | `<title>`, meta description, Open Graph, JSON-LD `ProfessionalService` |

## Reglas de contenido (no negociables)
1. **Nada inventado.** BIA es pre-revenue; VUCE es piloto sin producción. Decirlo así.
2. Ningún nombre de cliente, factura, cédula ni captura de portal gubernamental.
3. Cifras: solo las que están en el CV (p. ej. 1.300+ tests, ~2 h/mes ahorradas en Bosch, 15+ servidores, 5 países). Estimaciones van rotuladas "estimado".
4. No mencionar conflictos laborales.
5. Al hablar de desarrollo asistido por IA, nombrar **Claude Code**.

## Fuera de alcance (v1)
Blog, formulario con backend, multi-idioma, analítica.
