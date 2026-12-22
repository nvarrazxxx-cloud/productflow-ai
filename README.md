# ProductFlow.ai

Technology partner for business. AI solutions, automation, Telegram and WhatsApp integrations, custom software, and API/CRM infrastructure.

## Stack

- **Framework:** Next.js (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4
- **Motion:** Framer Motion + GSAP
- **Procedural Graphics:** Three.js (WebGL neural network with Canvas 2D / reduced-motion fallback)
- **Icons:** Lucide React

## Architecture

- `src/app/` — App Router pages and API routes (`/api/contact`)
- `src/components/neural/` — Procedural Three.js neural network & interactive intro gate
- `src/components/layout/` — Navigation header, footer, page shell
- `src/components/sections/` — Home page sections (Hero, About, Services, Solutions, Interactive Workflow, How We Work, Projects, Why ProductFlow, FAQ, Contact)
- `src/components/ui/` — Reusable minimal UI primitives
- `src/lib/` — Domain content, navigation data, validation, rate-limiting & webhook helpers

## Local Development

```bash
npm install
npm run dev
```

## Environment Variables (Optional)

The contact endpoint (`/api/contact`) validates submissions, applies honeypot and rate-limit anti-spam protection, and supports optional server-side forwarding:

- `TELEGRAM_BOT_TOKEN` — Optional Telegram Bot API token for lead delivery
- `TELEGRAM_CHAT_ID` — Optional Telegram chat ID for lead delivery
- `CONTACT_WEBHOOK_URL` — Optional webhook endpoint for CRM/notification forwarding

Never commit `.env.local` or secret tokens to the repository.

## Contact

Telegram: [@Productflowai](https://t.me/Productflowai)
