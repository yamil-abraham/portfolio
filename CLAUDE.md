# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Overview

Personal portfolio for Yamil Abraham (AI Engineer). Next.js 16 (App Router, Cache Components on), TypeScript, Tailwind CSS v4 (configured in `app/globals.css` with `@theme`, no tailwind.config), Motion (`motion/react`), deployed on Vercel. English only. The plan, the decisions made so far and the list of things still needed from the user live in `docs/ROADMAP.md`; read it before starting new work.

Next.js 16 differs from older versions: check `node_modules/next/dist/docs/` before using an API you're unsure of (see AGENTS.md).

## Commands

```bash
npm run dev            # dev server
npm run build          # production build (also generates the route types used by LayoutProps)
npm run lint           # eslint
npm run typecheck      # next typegen + tsc --noEmit
npm run test:e2e       # Playwright smoke tests (needs `npm run build` first)
npx playwright test -g "project filters"  # run a single test
npx prettier --write . # format (no semicolons, single quotes, Tailwind class sorting)
```

Smoke tests live in `tests/` and run against `next start` with the API keys blanked, so the chat and contact form stay offline (no Groq or Resend calls). Locally, set `PLAYWRIGHT_CHROMIUM_PATH` to use an installed Chromium instead of `npx playwright install`. CI (`.github/workflows/ci.yml`) runs lint, typecheck, build and the tests on every push.

## Architecture

- **All content lives in `content/profile.ts`**: profile, experience, projects, skills, education. Every section component reads from it, and `profileAsText()` turns it into the plain text the chat assistant is grounded on. To update the site, edit this file; don't hardcode content in components.
- **Layout** (`app/page.tsx`): two columns on large screens. `components/Intro.tsx` is the sticky left column (name, CTAs, `SectionNav` scroll spy, socials); the right column stacks the sections. On mobile it stacks into one column and `SectionHeading` becomes a sticky header. Section ids (`ask`, `about`, `experience`, `projects`, `skills`, `contact`) are shared by `SectionNav`, the chat prompt and `RichText`'s anchor links; keep them in sync.
- **Chat** (`components/AskMe.tsx` → `app/api/chat/route.ts` → `lib/chat-providers.ts`): streams plain text from Groq (`openai/gpt-oss-120b`, free tier, used when `GROQ_API_KEY` is set) or Anthropic (`claude-haiku-5-5`, when only `ANTHROPIC_API_KEY` is set); `CHAT_PROVIDER` and `CHAT_MODEL` override. The system prompt in `lib/chat-prompt.ts` must stay byte-stable for prompt caching. Provider rate limits surface as a friendly "busy" message; with no key the route returns 503 and the UI shows an offline message. Answers are rendered by `components/RichText.tsx`, a small safe Markdown subset (never inject HTML). Each reply ends with a hidden `<<<META {…}>>>` line (sources and follow-up questions); `lib/chat-meta.ts` hides it while streaming, validates the ids against `content/profile.ts` (whose `profileAsText()` prints `[source: …]` tags) and `components/AnswerExtras.tsx` renders source chips, project cards and follow-ups. Only the visible text is sent back as history.
- **Contact form** (`components/Contact.tsx` → `app/api/contact/route.ts`): validates with zod, has a honeypot field, and sends through Resend. Without `RESEND_API_KEY` and `CONTACT_TO_EMAIL` it returns 503. The templates are React Email components in `emails/` (shared `Layout` with a dark-mode stylesheet; images must be absolute URLs on the live site), rendered by `lib/contact-emails.ts`: a notification to Yamil (Reply-To is the visitor) and, only when `CONTACT_FROM_EMAIL` uses the verified yamilabraham.com domain, a confirmation to the visitor. `lib/contact-triage.ts` labels each message (Recruiter, Client, Collaboration, Other, Spam) with a one-line summary using Groq `openai/gpt-oss-20b`; it's best effort (null on timeout or without a key), and messages labeled Spam get no confirmation. The confirmation never echoes the visitor's message, so the form can't relay arbitrary text to someone else's inbox.
- `lib/rate-limit.ts` is a best-effort in-memory limiter (per serverless instance), not a hard cap.
- **Case studies** (`content/case-studies.ts`, keyed by project id) render at `/projects/[id]` (`app/projects/[id]/page.tsx`, prerendered with `generateStaticParams`); the project card links there and its image morphs into the hero with React `<ViewTransition>`. Chat project cards also link to the case study when one exists. Keep these general: they describe client products, so no internal names, tickets or people.
- `/resume` redirects to `RESUME_URL` (set in `next.config.ts`); the Download CV button points there.
- `components/CommandPalette.tsx` (⌘K / Ctrl+K: sections, copy email, CV, links; free text is sent to the chat through a `portfolio:ask` window event) and `components/KonamiEgg.tsx` (↑↑↓↓←→←→BA confetti; the hint is logged to the browser console) are mounted in `app/page.tsx`.
- `app/icon.tsx` and `app/opengraph-image.tsx` generate the favicon and the link-preview image. Vercel Analytics and Speed Insights are mounted in `app/layout.tsx`.
- The site lives at yamilabraham.com; `next.config.ts` redirects the old `yamil-abraham.vercel.app` host there.

Environment variables are documented in `.env.example`.
