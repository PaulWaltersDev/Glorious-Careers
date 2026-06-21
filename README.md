# Terrible Careers

A "terrible ideas" hackathon app. Enter your name, previous jobs, degree, and alma mater — get back 5 catastrophically unsuitable careers, each with a title, description, industry, and five notable (real or fictional) employers.

## Stack

- Next.js 14 (App Router, JavaScript)
- OpenAI `gpt-4o-mini` via the official SDK
- Plain CSS (no UI framework)

## Setup

```bash
npm install
cp .env.local.example .env.local
# then edit .env.local and paste your OpenAI key:
#   OPENAI_API_KEY=sk-...
```

## Run

```bash
npm run dev
```

Open http://localhost:3000.

## How it works

- The form (`app/page.js`) POSTs the four fields to `/api/suggest`.
- The API route (`app/api/suggest/route.js`) builds a satirical prompt (`lib/prompt.js`), calls OpenAI with `response_format: { type: "json_object" }`, validates the JSON shape (exactly 5 careers, each with 5 employers), and returns `{ careers: [...] }`.
- The page renders the careers as cards.
