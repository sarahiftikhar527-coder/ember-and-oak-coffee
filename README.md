# Ember & Oak — Coffee Shop Website

A fully responsive, dark-themed coffee shop website built with React, Vite, and Tailwind CSS.

## Pages

- **Home** — hero, featured menu, story teaser, stats, testimonials, CTA
- **About** — brand story, values, team
- **Menu** — filterable categories (Espresso, Filter, Cold Brew, Pastry)
- **Gallery** — masonry image grid with lightbox
- **Blog** — filterable article cards
- **Contact** — validated contact form, business info, FAQ accordion

## Tech stack

- React 18 + React Router 6
- Vite 5
- Tailwind CSS 3 (custom dark "espresso" theme, custom fonts, custom keyframes)
- Framer Motion (scroll reveals, page transitions, mobile menu)
- lucide-react (icons)

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    layout/     Navbar, Footer, page Layout (shared shell + <Outlet />)
    ui/         Button, Reveal (scroll animation), SectionHeading, PageHeader, Tag, Steam (signature motif)
    home/       Hero, MarqueeStrip, FeaturedMenu, StoryTeaser, StatsStrip, Testimonials, CtaBanner
    menu/       MenuTabs, MenuItemCard
    gallery/    GalleryGrid (with lightbox)
    blog/       BlogCard
    contact/    ContactForm, FaqAccordion
  data/
    dummyData.js   All placeholder content in one place — swap for a real API/CMS later
  hooks/
    useScrollToTop.js
  pages/
    Home.jsx, About.jsx, Menu.jsx, Gallery.jsx, Blog.jsx, Contact.jsx, NotFound.jsx
  App.jsx        Route definitions
  main.jsx       App entry point
  index.css      Tailwind layers + base styles
```

## Design notes

- **Palette**: espresso-dark background, cream text, gold accent, rust secondary accent — chosen to evoke roasted coffee rather than a generic dark UI.
- **Type**: Fraunces (display/serif) for headings, Manrope (sans) for body copy, JetBrains Mono for prices, eyebrows, and category labels — a nod to chalkboard-menu numbering.
- **Signature motif**: an animated rising-steam SVG (`components/ui/Steam.jsx`) reused in the hero, CTA banner, and 404 page.
- **Motion**: scroll-triggered reveals via the shared `Reveal` component, an orchestrated hero entrance, and a mobile-menu slide. `prefers-reduced-motion` is respected globally in `index.css`.
- **Images**: Unsplash URLs are used as placeholders in `dummyData.js` — replace with your own photography before launch.

## Customizing

- Update business info (address, phone, hours) in `src/data/dummyData.js` → `locationInfo`.
- Update menu items, blog posts, gallery images, and team bios in the same file.
- Colors and fonts are defined in `tailwind.config.js` under `theme.extend`.
- The contact form currently simulates a submission client-side — connect `ContactForm.jsx`'s `handleSubmit` to a real backend or form service (e.g. Formspree, your own API) before going live.
