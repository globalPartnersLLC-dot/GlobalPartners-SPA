# Global Partners LLC website

A responsive, frontend-first corporate website built with React, TypeScript, Vite, and Tailwind CSS v4. It has separate home, About (`/about/`), Services (`/services/`), Why us (`/why-us/`), Contact (`/contact/`), and Careers (`/careers/`) pages, with Vite configured to build each page as its own HTML entry. Styling uses custom CSS for the art-directed brand system and layout; Lucide React supplies interface icons.

## Setup

Requirements: Node.js 18+ and npm.

```sh
npm install
npm run dev
```

## Build and preview

```sh
npm run typecheck
npm run build
npm run preview
```

## Configuration

Edit `src/data/siteConfig.ts` to update the company name, verified address, directions link, and navigation. The contact email is intentionally blank because none was provided. Once a verified email is available, set `contactEmail` there; valid form submissions will open a prefilled email draft. The draft still needs to be sent by the visitor.

The light/dark theme choice is saved in the visitor's browser. Technology wordmarks shown below the hero describe areas of experience and do not imply vendor affiliation.

The home page also includes partnership principles and a short FAQ instead of fabricated customer testimonials or quotes. The floating GP Guide widget uses preset answers only; update its prompts and responses in `src/components/ChatWidget.tsx`. The founder profile layout and draft thoughts are in `src/sections/FoundersSection.tsx`; replace the names and copy and add photos when approved. The Careers page’s open positions section is at `#open-positions`; add listings there only after roles are confirmed.

Until a delivery destination is configured, the contact form validates locally and explains that the demo does not send or store messages. To connect a real form provider later, replace the submit handler in `src/sections/ContactSection.tsx` with that provider's documented endpoint and show confirmation only after a successful response.

Service descriptions and labels live in `src/data/services.ts`. All copy avoids unverified client, workforce, certification, vendor-partner, or performance claims.
