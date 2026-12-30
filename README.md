# Northstar Login

A small React + Vite sign-in experience with a Node.js/Express mock API and a
protected demo dashboard. The login flow is for local demonstration only; it
does not create a production session or use a database.

## Run locally

```sh
npm install
npm run dev:all
```

Open the Vite URL shown in the terminal (usually `http://localhost:5173`).
The `dev:all` command starts Vite and the Express API together.

## Demo credentials

- Email: `demo@northstar.dev`
- Password: `Welcome2026!`

Any other valid-looking credentials are rejected by the API.

## GitHub Pages

The repository includes a GitHub Actions workflow that builds and deploys the
frontend to GitHub Pages on pushes to `main`. In the repository settings, set
**Pages → Build and deployment → Source** to **GitHub Actions**.

GitHub Pages only serves static files; it does not run the Express API. The
published login screen therefore cannot authenticate until the API is deployed
to a separate Node.js host and the frontend is configured to call that API.

## Project structure

- `src/App.jsx` contains the login form, frontend validation, and dashboard.
- `src/styles.css` contains the responsive page styles.
- `server/index.js` contains the static demo authentication endpoint.
- `vite.config.js` proxies `/api` requests to Express on port 3001.
