# Gruha

Marketing site for **Gruha** — the shared operating system for your remodel. Organizes bills, timelines, and communication between every stakeholder in a construction project.

## Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [Tailwind CSS v4](https://tailwindcss.com/)
- TypeScript

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push this repo to GitHub (or GitLab/Bitbucket).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — no extra config needed.
4. Click **Deploy**.

Or use the CLI:

```bash
npm i -g vercel
vercel
```

Follow the prompts for production: `vercel --prod`.

## Customize

| Area | File |
|------|------|
| Copy & sections | `src/components/*.tsx` |
| Colors & fonts | `src/app/globals.css`, `src/app/layout.tsx` |
| SEO metadata | `src/app/layout.tsx` |
| Waitlist form | `src/components/Waitlist.tsx` — wire to [Formspree](https://formspree.io), Resend, or your API |

## Project structure

```
src/
  app/
    layout.tsx    # fonts, metadata
    page.tsx      # landing page
    globals.css   # design tokens
  components/
    Header.tsx
    Hero.tsx
    Problem.tsx
    Features.tsx
    Stakeholders.tsx
    HowItWorks.tsx
    Waitlist.tsx
    Footer.tsx
```
