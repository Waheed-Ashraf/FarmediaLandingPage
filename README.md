# FARMEDIA landing page

React + TypeScript + Vite landing page for FARMEDIA, fresh fruit and vegetable exporters from Sadat City, Egypt. Animations use Framer Motion.

## Run

```bash
npm install
npm run dev       # local dev server
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Where things live

- `src/data.ts`: company details, contact info and every product (varieties, season months, packaging, sizes). Edit this file to change content; the product grid, modal, harvest calendar, hero "in season" card and inquiry form all read from it.
- `src/components/`: one file per section (Navbar, Hero, Marquee, About, Products, Seasons, Process, Contact, Footer).
- `src/styles.css`: design tokens (colours, fonts) at the top, responsive breakpoints at the bottom (1100, 960, 720, 560 px).
- `public/images/`: product photos and logo taken from the FARMEDIA catalogue.

## Notes

- The inquiry form has no backend. It opens WhatsApp (or the visitor's email app) with the message filled in.
- The "In season" card and the highlighted calendar column use the visitor's current month.
- Animations respect the operating system's "reduce motion" setting.
