# Arabity

Demo car-rental experience for Egypt, built with React 19, Vite, and TypeScript.

## Stack

- React 19 + TypeScript
- Vite with base path `/arabity/`
- HashRouter for GitHub Pages
- Plain CSS, RTL Arabic interface
- Inline SVG illustrations and icons

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deployment

Pushing to `main` triggers the GitHub Actions workflow in
`.github/workflows/deploy.yml`, which builds the app and deploys `dist` to
GitHub Pages at https://ahmeddsamii21.github.io/arabity/.

## Routes

- `#/` — home, search, featured cars
- `#/cars` — full car listing and filters
- `#/cars/:id` — car details and booking
- `#/my-bookings` — saved bookings from localStorage

Bookings are stored locally in the browser. There is no backend and no payment
collection in this phase.
