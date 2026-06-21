# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

"Terrible Careers" — a hackathon app ("terrible ideas" theme). User submits name, previous jobs, degree, and alma mater; an LLM returns 5 catastrophically unsuitable careers, each with title, description, industry, and 5 notable employers.

## Commands

```bash
npm install            # install deps
npm run dev            # dev server at http://localhost:3000
npm run build          # production build
npm start              # serve the production build
npm run lint           # next lint (no eslint config committed yet — add if needed)
```

No test framework is configured. There is no command to run a single test.

Before running, copy `.env.local.example` to `.env.local` and set `OPENAI_API_KEY`. The dev server reads it automatically; `npm run dev` must be restarted after changing env.

## Architecture

Single Next.js 14 App Router app (JavaScript). No separate backend.

Request flow (the one thing to understand):

1. `app/page.js` — client component (`"use client"`) holds form state for `{ name, jobs, degree, almaMater }`. On submit it POSTs JSON to `/api/suggest` and renders returned careers as cards.
2. `app/api/suggest/route.js` — server route. Validates the four fields are non-empty strings (→ 400), checks `OPENAI_API_KEY` is set (→ 500), calls OpenAI `chat.completions.create` with `model: "gpt-4o-mini"` and `response_format: { type: "json_object" }`, then runs `validateCareers()` on the parsed JSON (exactly 5 careers, each with `title`/`description`/`industry` strings and `notable_employers` array of exactly 5 strings). Shape mismatch → 502. Returns `{ careers }`.
3. `lib/prompt.js` — `buildPrompt({ name, jobs, degree, almaMater })` returns `{ system, user }`. The system prompt fixes the JSON schema and the satirical tone; the user message includes a one-shot accountant→lion-tamer example to anchor the style. **Tune tone and schema here, not in the route.**

`jsconfig.json` defines the `@/*` path alias (maps to repo root), used by the route to import `@/lib/prompt`.

`app/globals.css` is the single stylesheet, imported once from `app/layout.js`. Plain CSS with CSS variables — no Tailwind, no UI library.

## Conventions

- The JSON contract between LLM and UI is load-bearing: `careers: [{ title, description, industry, notable_employers: [×5] }]` (×5 items). `validateCareers()` in the route is the enforcement point — if you change the schema, update both the prompt in `lib/prompt.js` and the validator.
- Errors flow back as `{ error: string }` with HTTP status 400/500/502. The page reads `data.error` and shows it inline.
- `.env.local` is gitignored. Never commit a real `OPENAI_API_KEY`.
