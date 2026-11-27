# First Aid Network Australia (React + Tailwind CSS)

UI-only clone built with React 19, Vite, React Router and Tailwind CSS v4.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Structure

- `src/pages/` – one component per page (`services/` holds the course & service pages)
- `src/components/Navbar.jsx` – header with Courses/Services dropdowns and mobile menu (React state)
- `src/components/Footer.jsx` – site footer
- `src/hooks/useInteractions.js` – carousels, slider, counters, FAQ accordion, scroll reveal, forms
- `src/routes.jsx` – routes with page titles/descriptions
- `src/index.css` – Tailwind setup, theme colours, fonts and custom animations
- `public/` – images, logo, fonts, favicon
- `static-html/` – earlier plain HTML version (not used by the React app)

Forms are UI only — submitting shows a confirmation message and sends nothing.
