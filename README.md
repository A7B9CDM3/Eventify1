# Eventify (event)

A small React + Vite single-page app for browsing events. This repository contains a Vite + React frontend scaffolded for fast development and production builds.

## What this is

- Frontend built with React and Vite.
- Client-side routing via `react-router-dom`.
- ESLint configured for linting.

## Prerequisites

- Node.js (recommended 18+)
- npm (comes with Node) or yarn

If you don't have Node installed, get it from https://nodejs.org/.

## Quick start

1. Install dependencies

```bash
npm install
```

2. Run the dev server

```bash
npm run dev
```

Open the app at the address printed in your terminal (usually http://localhost:5173).

3. Build for production

```bash
npm run build
```

4. Preview the production build locally

```bash
npm run preview
```

5. Lint the project

```bash
npm run lint
```


## Available scripts (from `package.json`)

- `npm run dev` - start Vite dev server
- `npm run build` - produce a production build
- `npm run preview` - locally preview the production build
- `npm run lint` - run ESLint on the project


## Project structure

Top-level files

- `index.html` - HTML entry
- `vite.config.js` - Vite configuration
- `package.json` - scripts and dependencies
- `README.md` - this file

src/

- `main.jsx` - React entry
- `App.jsx` - top-level app component
- `index.css`, `App.css` - global and app styles
- `pages/` - route pages (Home, Events, About, Contact, NotFound)
- `assets/` - static assets used by the app

Example structure (trimmed):

```
src/
	App.css
	App.jsx
	index.css
	main.jsx
	assets/
		react.svg
	pages/
		About.css
		About.jsx
		Contact.css
		Contact.jsx
		Events.css
		Events.jsx
		Home.css
		Home.jsx
		NotFound.jsx
```


## Dependencies

Key dependencies (see `package.json` for full list):

- `react` & `react-dom` (React 18)
- `react-router-dom` (client routing)
- `vite` (bundler / dev server)


## Contributing

- Fork the repository and make changes on a feature branch.
- Run `npm install` and `npm run lint` before opening a PR.
- Include a brief description of what you changed and why.

## Troubleshooting

- If the dev server fails to start because the port is in use, either stop the process occupying the port, or run Vite on a different port:

```bash
# run Vite dev server on port 3000
npx vite --port 3000
```

- If you see unexpected ESLint errors, you can run `npm run lint` to see details and fix them.

## License

No license file provided in this repository. Add a `LICENSE` file if you want to specify one.


## Notes

This README is a quick starter. If you want, I can:

- Add a small CONTRIBUTING.md and CODE_OF_CONDUCT
- Add a license (MIT recommended)
- Add basic CI (GitHub Actions) to run lint/build on push
