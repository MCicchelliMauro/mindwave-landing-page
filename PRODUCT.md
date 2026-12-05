# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dueños de negocio y founders en LatAm, sin foco excluyente entre dos perfiles: comercios y PyMEs que necesitan presencia digital, automatización o e-commerce (referencias a MercadoPago, SEO local); y founders/startups tech que buscan un MVP o producto de software a medida. Llegan vía landing page, completan el formulario de contacto y avanzan a un chat de descubrimiento con IA que arma el brief del proyecto.

## Product Purpose

MINDWAVE es una agencia de desarrollo de software e inteligencia artificial. Transforma ideas en software: sitios web, e-commerce, landing pages, portfolios, chatbots/automatizaciones (n8n) y restructuración/migración de plataformas existentes. Éxito significa que un visitante deja un brief de proyecto calificado (vía el chat de descubrimiento) que el equipo puede convertir en trabajo.

## Positioning

Velocidad y calidad de entrega es el diferenciador real; la IA es una herramienta de ejecución, no la promesa central. El copy de marca ("fusionamos IA con experiencia humana", "arquitectos de la revolución digital") es posicionamiento de marketing y puede sonar más grande de lo que literalmente es — no tratarlo como compromiso de producto a expandir. El chat de descubrimiento con IA (Gemini/Claude) sigue siendo una pieza legítima de UX de captación de leads, no el pilar de la propuesta de valor.

## Operating Context

Flujo de conversión: landing → ContactModal (nombre/email/mensaje) → `POST /api/leads` crea lead + conversación → redirect a `/descubrimiento?lead=&conv=` → chat de IA guiado hasta un brief final (marcador `---BRIEF_FINAL---`) → notificación a `proyecto.mindwave@gmail.com`. El chat de IA usa Gemini por defecto para no consumir tokens de Claude, con Claude disponible si hace falta más coherencia. El brief se piensa entregar vía n8n cuando esté disponible esa integración (hoy: email).

## Capabilities and Constraints

Servicios ofrecidos: Chatbots & Automatizaciones (n8n), Sitios Web para Comercios, Landing Pages, Portfolios, Tienda Online (MercadoPago/Stripe), Restructuración & Migración. Stack existente: React 19 + Vite + TypeScript + Tailwind 4, GSAP + Framer Motion para animación, react-router-dom, funciones serverless de Vercel (`api/`), Drizzle ORM + Neon Postgres, Resend para email. Mercado de referencia: Argentina/LatAm (MercadoPago, español rioplatense en respuestas del equipo).

## Brand Commitments

Nombre: MINDWAVE. Tagline actual: "Transformamos Ideas en Software". Idioma del sitio: español.

## Evidence on Hand

Portfolio de 4 proyectos reales (solo texto, sin capturas todavía):
1. **CRM-Gimmaster** — SaaS de gestión para gimnasios: cobros recurrentes con Mercado Pago, control de accesos por QR, lead scoring con IA (OpenAI), panel de métricas (MRR/KPIs), RBAC. B2B SaaS.
2. **MenuFlow AI** — automatización de marketing para restaurantes: integración con POS y redes sociales, promociones automáticas, reservas, notificaciones. B2B SaaS.
3. **SynthVoice** — traducción y clonación de voz en tiempo real de baja latencia (LiveKit, Whisper, Qwen, CosyVoice, RVC), barge-in. B2B/B2C SaaS.
4. **Tu Data Astral** — plataforma astrológica con IA: cartas natales en tiempo real, mandalas interactivos, interpretaciones generativas personalizadas. B2C web app.

El propio chat de descubrimiento con IA es evidencia viva de capacidad técnica, pero no es el diferenciador de marca (ver Positioning).

Ausencias explícitas — no fabricar: no hay pricing público, no hay testimonios de clientes, no hay métricas de resultados de clientes. Solo estos 4 proyectos y el chat de IA son evidencia disponible por ahora.

## Product Principles

- La ejecución (velocidad, calidad, entrega real) vende más que el relato de "somos una agencia de IA" — el copy puede ser ambicioso, pero el producto no debe prometer más IA de la que realmente usa.
- El portfolio de proyectos reales es la prueba de capacidad técnica; no inventar clientes, testimonios ni métricas que no estén en Evidence on Hand.
- El chat de descubrimiento es una herramienta de calificación de leads, no una feature de producto a expandir sin que el negocio lo pida.
- Servir dos audiencias (comercios/PyMEs y founders tech) sin fragmentar el mensaje — el sitio no debe elegir un solo segmento a costa del otro.
