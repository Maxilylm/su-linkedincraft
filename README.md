# LinkedInCraft

> Turn one outreach scenario into five ready-to-send LinkedIn messages, each written for a different stage of the conversation.

**[Live demo](https://linkedincraft-mlx.vercel.app)**

Cold outreach on LinkedIn fails on format as often as it fails on content: a connection request has a hard 300-character limit, an InMail wants a subject line, a follow-up has to add value rather than just bump the thread. LinkedInCraft takes your purpose, who you are, what you are offering, and whatever you know about the target — including a pasted About section — and asks Llama 3.3 for all five formats at once, each with its own tone. Character counts are recalculated server-side from the actual message body rather than trusted from the model.

## Features

- Purpose picker — sales, recruiting, networking, partnership, or fundraising — that steers the whole set
- Five variants per run: connection request, first DM, professional follow-up, InMail with subject line, and an engagement comment
- Optional target details and pasted LinkedIn summary for personalization
- Per-message tone label and accurate character count, with LinkedIn's 300-character request limit called out
- A usage tip attached to each variant covering timing and reply rates
- Copy any single message to the clipboard

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- Groq API — `llama-3.3-70b-versatile` in JSON mode
- Deployed on Vercel

## Running locally

```bash
npm install
npm run dev
```

Requires `GROQ_API_KEY` in `.env.local`, read by the `/api/generate` route.

---

Part of a series of 91 small web apps. [Browse them all](https://lorenzoylosada.vercel.app).
