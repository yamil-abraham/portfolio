# Roadmap del portfolio

Objetivo: un sitio que, en menos de 30 segundos, le deje claro a cualquier visitante (reclutador, cliente o colega) quién es Yamil, qué hace hoy (AI Engineer: LLMs, RAG, sistemas multi-agente) y qué logró, y que le dé ganas de contactarlo.

Estado: el sitio no se actualiza desde diciembre de 2023. El contenido muestra el perfil IoT/embebidos de 2023 y no refleja los últimos 3 años de trabajo con LLMs.

## Diagnóstico

### Contenido (el problema más grande)
- **Proyectos:** hay 6 proyectos de Webee y Volt Motors (IoT y embebidos). No aparece nada del trabajo con IA: RankAbove.ai, EY/Globant, GEIA, el asistente on-premise para Airbus, los chatbots RAG para Hard Rock, Synergise y AnyoneAI.
- **No hay sección de experiencia.** Es lo primero que busca un reclutador y es lo más fuerte del CV.
- **Hero:** dice "Hey There!, I'm Yamil" y "IA ENGINEER" (mezcla español e inglés). No hay una propuesta de valor ni un botón de acción principal.
- **About Me:** texto genérico y lleno de emojis, sin datos concretos (años de experiencia, empresas, resultados).
- **Skills:** 20 logos sin nombre (el texto alternativo es "Imagen 1", "Imagen 2"…), alojados en imgur y uno en Bing. No reflejan el stack actual (LangChain, LlamaIndex, FastAPI, Azure, etc.).
- **"Download CV"** abre un archivo viejo de Google Drive.

### Bugs y detalles rotos
- **El formulario de contacto guarda los mensajes en MongoDB, pero nunca te avisa.** `utils/emailTransport.js` existe pero no está conectado, así que los mensajes probablemente nunca llegan a tus manos.
- Si el envío falla, `fetchSendEmail` devuelve el error de axios y la interfaz muestra un aviso de **éxito**.
- Si la misma persona escribe dos veces, el segundo mensaje se rechaza (respuesta 203).
- El botón "Contact Me" del About no hace nada.
- El ícono de Twitter apunta a `#`.
- El menú móvil dice "Contacs".
- No hay favicon, carpeta `public/`, meta description ni imagen Open Graph, así que el link se ve pobre al compartirlo en LinkedIn o WhatsApp.
- El modo claro está roto: las secciones tienen fondos oscuros fijos.

### UX y rendimiento
- Las animaciones de desenfoque y escala se repiten cada vez que una sección entra o sale de la pantalla. Cansan la vista y no respetan `prefers-reduced-motion`.
- El carrusel de proyectos avanza solo todo el tiempo (`autoplaySpeed: 100`), así que no da tiempo a leer.
- Las alturas fijas (`1150px`, `800px`) cortan el contenido o dejan huecos según la pantalla.
- La fuente Heebo en peso 100 es demasiado fina para leer con comodidad.
- `Projects.jsx` importa `database/index.js`, que arrastra mongoose al bundle del navegador.
- Las imágenes vienen de imgur por hotlink, sin `next/image`.
- `CodeContact.jsx` tiene 560 líneas de `<Text>` repetidos.

### Stack
Next.js 13.4 con Pages Router, Chakra UI v2, MongoDB solo para el formulario de contacto, JavaScript sin tipos y sin tests. Todo está desactualizado unos 3 años.

## Propuesta

**Reconstruir en lugar de parchear.** El código es chico (unas 1.500 líneas) y casi todo está por reescribirse. Conviene conservar las ideas con personalidad (el contacto con estilo de editor de código y las caricaturas arrastrables), pero hacerlas sobre una base nueva.

- **Stack sugerido:** Next.js (última versión, App Router) + TypeScript + Tailwind + Motion, generado estático en Vercel. Es el mismo stack que usás en RankAbove, así que el sitio también funciona como muestra de tu trabajo.
- **Sin MongoDB:** el formulario envía un email con Resend (o similar) a tu casilla.
- **Una sola fuente de verdad para el contenido:** un archivo `content/profile.ts` con la experiencia, los proyectos y las skills, armado a partir del CV. Actualizar el sitio pasa a ser editar ese archivo.

### Arquitectura de información (una página, en este orden)
1. **Hero:** nombre, "AI Engineer — LLMs, RAG & Multi-Agent Systems", una frase de propuesta de valor y dos botones: "Ver proyectos" y "Contactar / CV".
2. **Franja de números:** 7 años construyendo software, 3 años en LLMs, empresas y marcas (Airbus, EY, Hard Rock, Purdue), etc.
3. **Experiencia:** línea de tiempo interactiva. Cada puesto muestra una línea de resumen y se expande con los logros y las tecnologías.
4. **Proyectos destacados:** cards con el formato problema → solución → impacto y filtros (IA/LLM · ML · IoT · Embebidos). Más adelante, cada uno puede tener su propia página de caso de estudio.
5. **Skills:** agrupadas por categoría, como las del CV, con chips de texto legibles.
6. **Sobre mí:** breve y personal, con foto. Incluye formación e idiomas (ES, EN C1, DE B1).
7. **Contacto:** formulario que sí envía el mensaje, además de email, LinkedIn y GitHub.

### Diferencial: "Preguntale a mi portfolio"
Un chat con RAG sobre tu CV y tus proyectos ("¿Trabajó con sistemas multi-agente?"). Para un AI Engineer, es la demostración más directa de lo que sabe hacer. Necesita guardas: límite de uso, respuestas acotadas a tu perfil y costo controlado (un modelo chico, con caché).

## Plan por sesiones

| # | Sesión | Entregable |
|---|--------|------------|
| 0 | **Decisiones** (respuestas a las preguntas de abajo) | Alcance cerrado |
| 1 | **Arreglos rápidos sobre el sitio actual** (opcional, si querés algo presentable ya) | Título "AI Engineer", hero y About actualizados, link al CV nuevo, contacto que envía email, bugs corregidos, meta tags y favicon |
| 2 | **Base nueva** | Next.js + TS + Tailwind en una rama, sistema de diseño (paleta, tipografía, espaciado), layout y navegación |
| 3 | **Contenido** | `content/profile.ts` armado desde el CV, más los textos del hero, el about y los proyectos |
| 4 | **Secciones** | Hero, franja de números, experiencia, proyectos con filtros, skills, about y contacto |
| 5 | **Interacción y pulido** | Animaciones con propósito (y `reduced-motion`), caricaturas, modo claro/oscuro, mobile-first |
| 6 | **Calidad** | SEO, Open Graph, sitemap, Lighthouse ≥ 90, accesibilidad, Vercel Analytics, tests de humo con Playwright y CI |
| 7 | **Chat "Ask my portfolio"** | Endpoint con RAG sobre el contenido, con límites de uso y costo |
| 8 | **Dominio** | Compra del dominio, configuración en Vercel y redirects |
| 9+ | **Extras** | Página de caso de estudio por proyecto, blog o notas técnicas |

## Decisiones (2026-12-10)

- **Público:** reclutadores y clientes. El hero tiene dos botones: "Hire me / Work with me" y "Download CV".
- **Idioma:** solo inglés. La fase de i18n queda descartada.
- **Confidencialidad:** se pueden nombrar Airbus, EY, Hard Rock, Purdue, etc.
- **Título:** AI Engineer. Las fechas del CV son correctas (hubo puestos en paralelo), así que la línea de tiempo tiene que mostrar bien esas superposiciones. La licenciatura en Siglo 21 está terminada.
- **Enfoque:** reconstrucción completa (ver "Dirección de diseño").
- **Chat "Ask my portfolio":** sí.
- **Dominio:** se recomienda comprar `yamilabraham.com` (libre al 2026-12-10, unos USD 10–15 por año), con redirect 301 desde los `*.vercel.app`. Hoy hay dos hosts con el mismo sitio: `yamil-abraham.vercel.app` y `portfolio-yamil-abraham.vercel.app` (este último figura en el perfil de GitHub).

## Dirección de diseño

Se toman como referencia patrones probados:
- **Layout de dos columnas**, como brittanychiang.com: la izquierda queda fija con el nombre, el rol, una frase, la navegación y los links; la derecha scrollea con About, Experience y Projects. Un reclutador lo recorre en segundos. En mobile se apila en una sola columna.
- **Proyectos con formato de caso de estudio:** problema → solución/arquitectura → impacto con números. Se priorizan sistemas en producción por encima de proyectos de tutorial.
- **El chat como pieza central:** un input "Ask me anything about Yamil" en el hero, con preguntas sugeridas. Usa RAG sobre `content/` y responde solo con datos reales, citando la sección de donde sale cada dato.
- **Personalidad:** se conservan el contacto con estilo de editor de código y las caricaturas, usados con moderación. El tema es oscuro y las animaciones son sutiles, con soporte de reduced-motion.

## Inventario de contenido

**Proyectos destacados (en orden):**
1. **RankAbove.ai** (Fulcrum): producto en vivo, https://www.rankabove.ai. Liderazgo técnico y de producto.
2. **EY Capital Edge Assistant + generadores multi-agente** (Globant): 4M+ embeddings; redacción de documentos que pasa de días a horas.
3. **Asistente LLM on-premise para Airbus** (Band of Coders): Ollama, Llama y GPU local, sin datos que salgan de la red.
4. **Asistente para el personal de Hard Rock Hotels** (Perpetual Labs): RAG full stack, desplegado en 2 hoteles.
5. **Learniverse** (tesis, código abierto): plataforma educativa gamificada con avatares 3D y feedback con GPT. Repo github.com/yamil-abraham/learniverse. Ojo: el `homepage` del repo apunta a learniverseapp.com, que no resuelve.
6. **GEIA: gateway multi-proveedor con LiteLLM** (Globant).
7. **Chatbots RAG para el sector público y educación en EE. UU.** (Synergise).
8. **Visión por computadora en Jetson Nano: detección de aplastamiento de lechones** (Webee), más asset tracking.
9. **Sistemas de control para el vehículo eléctrico** (Volt Motors): +2 h de autonomía.

**No mostrar:** MNIST, Titanic y los notebooks de 2023 (la investigación coincide en que restan más de lo que suman). Opcional: `cue_ball_tracking` (filtro de Kalman), como proyecto secundario.

**Falta:** una foto actualizada (hoy se usa imgur `1XnLkCl.png`), capturas de RankAbove y Learniverse (se pueden tomar de los sitios en vivo) y el PDF del CV actualizado (el link de Drive actual está viejo).

## Pendientes del usuario (se consiguen al final, antes de publicar)

- [ ] **Foto actual** (si no hay, se usa la de imgur `1XnLkCl.png`)
- [x] **PDF del CV actualizado** o link de descarga para el botón "Download CV" (`RESUME_URL` en Vercel; el texto del sitio ya está al día con el CV del 2026-12-11)
- [x] **Chat:** se eligió Groq gratis (`openai/gpt-oss-120b`). Límites del plan gratuito: ~8K tokens/min y 200K/día (unas 2 preguntas por minuto). Claude Haiku 5.5 queda como alternativa cargando `ANTHROPIC_API_KEY`.
- [x] **Cargadas en Vercel** `GROQ_API_KEY`, `RESEND_API_KEY` (Sensitive) y `CONTACT_TO_EMAIL`, para production y preview.
- [x] ~~Rotar las keys de Resend y Groq~~: Yamil decidió conservarlas.
- [x] **Resend:** cuenta creada con yamilabraham94@gmail.com (sin dominio propio solo puede enviar a ese email)
- [x] **Dominio:** `yamilabraham.com` comprado en Vercel (2026-12-11), con `www` y `yamil-abraham.vercel.app` redirigiendo (308). Falta: activar la renovación automática y retirar `portfolio-yamil-abraham.vercel.app` (el proyecto viejo, que sigue mostrando el sitio de 2023).
- [x] **Capturas** de RankAbove y Learniverse, tomadas de los sitios en vivo (sin las cifras de ejemplo de la portada de Learniverse)
- [x] **Learniverse:** publicado en https://learniverse.yamilabraham.com (2026-12-11). Se actualizaron `NEXTAUTH_URL`, `NEXT_PUBLIC_APP_URL` y el homepage del repo. `learniverse.vercel.app` es de otra persona. `learniverseapp.com` venció el 2026-10-14; `learniverse-snowy.vercel.app` todavía redirige ahí (cambiarlo en el dashboard o quitarlo).
- [ ] **GitHub:** actualizar el link del perfil al dominio nuevo

## Sitios de referencia (verificados el 2026-12-10)

| Sitio | Qué tomar |
|---|---|
| [brittanychiang.com](https://brittanychiang.com) (repo [bchiang7/v4](https://github.com/bchiang7/v4): 8.3k ⭐, 4.2k forks) | Layout base: columna izquierda fija y contenido a la derecha. Experiencia con fecha, rol, párrafo y chips. Cards de proyecto con captura y una métrica destacada. Link "View Full Résumé". Un easter egg. |
| [royamit.vercel.app](https://royamit.vercel.app) ([repo](https://github.com/royamit1/Portfolio)) | Chat con preguntas sugeridas ("Walk me through your best project"…), respuestas en streaming y atajos /projects, /resume. |
| Portfolio de Adebayo Omolumo ([post en dev.to](https://dev.to/adebayoomolumo/i-built-an-ai-portfolio-that-actually-answers-your-questions-43d5)) | El chat responde con cards (proyecto, timeline, stats, contacto) en lugar de solo texto. Las preguntas frecuentes se resuelven sin LLM y el LLM queda como respaldo. Su sitio da error 500: es la advertencia de mantenerlo simple y robusto. |
| [eugeneyan.com](https://eugeneyan.com) · [huyenchip.com](https://huyenchip.com) | Tono de AI Engineer reconocido: un titular de una línea sobre "AI en producción" y la credibilidad apoyada en logros concretos. |
| [joshwcomeau.com](https://www.joshwcomeau.com) | Microinteracciones con personalidad, útiles como inspiración para las caricaturas. |

## Progreso

**2026-12-11, chat enriquecido, emails nuevos y ⌘K (rama `redesign`):**
- Chat: cada respuesta cita sus fuentes (chips que llevan a la sección), muestra tarjetas de los proyectos citados y sugiere preguntas de seguimiento. El modelo agrega una línea oculta `<<<META …>>>` que se valida contra el perfil.
- Emails con React Email (`emails/`): cabecera con avatar, modo oscuro, confirmación con "qué pasa ahora" y dos proyectos destacados; el aviso a Yamil trae categoría y resumen hechos por IA (Groq gpt-oss-20b), ubicación y hora. Los mensajes marcados como spam no reciben confirmación.
- Paleta ⌘K con acciones y preguntas al chat; easter egg Konami con pista en la consola.
- Cambios externos: portfolio-yamil-abraham.vercel.app redirige a yamilabraham.com; homepage del repo y link del CV (Google Doc) actualizados.
- Pendiente de Yamil: redirección de learniverse-snowy.vercel.app, link del perfil de GitHub y LinkedIn, re-subir el PDF del CV como nueva versión en Drive.

**2026-12-11, detalles visuales (rama `redesign`):**
- Capturas de RankAbove y Learniverse en sus tarjetas; Learniverse publicado en learniverse.yamilabraham.com.
- Stickers arrastrables (auriculares y teléfono) junto al avatar en `components/AvatarPlayground.tsx`: al soltarlos sobre el avatar o tocarlos muestran un globito; el del teléfono lleva a #contact.
- Las secciones aparecen al hacer scroll (`components/Reveal.tsx`) y las capturas de proyectos se agrandan levemente con hover. Todo respeta "reducir movimiento".
- El pie de página ya no dice que el chat usa Claude (ahora usa Groq).

**2026-12-11, calidad (rama `redesign`):**
- Lighthouse: de 95/97/100/100 a 100/100/100 (velocidad, accesibilidad, buenas prácticas) en celular y escritorio. Se subió el contraste del texto gris chico, se ajustó el tamaño del avatar y el CSS va dentro del HTML (`experimental.inlineCss`).
- Vercel Analytics y Speed Insights instalados en `app/layout.tsx`. Activados.
- Tests de humo con Playwright (`tests/smoke.spec.ts`, 7 casos en escritorio y celular) y CI en GitHub Actions (lint, tipos, build, tests) en cada push.
- Resend: dominio `yamilabraham.com` creado (id 06e4e4cd-cda4-48fa-8729-26de8c176555). DNS cargados: DKIM, TXT `send` y CNAME `rsend`. Yamil cargó el MX, el dominio quedó verificado y `CONTACT_FROM_EMAIL` es `Yamil Abraham Portfolio <hello@yamilabraham.com>`. Analytics y Speed Insights activados en el dashboard. Publicado en `main`.

**2026-12-11, publicado en `main` (https://yamil-abraham.vercel.app):**
- Chat con Groq, limitado a preguntas sobre el perfil (rechaza clima, matemática, código, cambios de instrucciones, etc.).
- Contenido actualizado con el CV nuevo: puesto de IoT Engineer en Exomindset (mayo 2026) y el proyecto OEE de Pertrak. RankAbove figura en producción como beta cerrada.
- Verificado en producción: home, chat, rechazo fuera de tema, /resume (307), imagen OG (200) y validación del formulario.


**2026-12-10, rama `redesign` (sin commitear ni publicar):**
- Sesiones 2–4 completas: base nueva (Next.js 16, TypeScript, Tailwind 4, Motion), `content/profile.ts` armado desde el CV, y todas las secciones (intro fija, chat, about con números, experiencia expandible, proyectos con filtros, skills/educación y contacto con vista previa de código).
- El chat (sesión 7) ya está programado: Claude Haiku 5.5 con streaming, grounding en `content/profile.ts`, prompt caching y rate limit. Falta la API key para probarlo con respuestas reales.
- El formulario envía con Resend; falta la configuración (ver pendientes).
- SEO base: metadata, imagen Open Graph generada, favicon, sitemap y robots.
- Verificado: build, lint y typecheck sin errores; capturas en desktop y mobile; chat (modo offline), filtros, experiencia y formulario probados en un navegador.

**Próximos pasos:**
1. Revisión de textos por parte de Yamil (`content/profile.ts`), especialmente el problema/solución/impacto de cada proyecto y la línea "Open to new roles and freelance projects".
2. Cargar las API keys en Vercel, probar el chat con preguntas reales y ajustar el prompt.
3. Sesión 5: pulido (stickers arrastrables de auriculares y teléfono en `public/images/`, microinteracciones) y capturas de RankAbove y Learniverse para sus cards.
4. Sesión 6: Lighthouse, accesibilidad, Vercel Analytics, tests de humo con Playwright y CI.
5. ~~Merge a `main` y publicación~~ (hecho el 2026-12-11). Dominio y redirects listos el mismo día.
