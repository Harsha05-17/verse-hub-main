# Verse Hub

Verse Hub is a web application prototype built with React, TypeScript, and Vite. The repository also contains a local SQLite database file and backend-related source; the exact data model and deployment readiness should be reviewed before treating it as a production application.

## Technology

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router
- TanStack Query
- Chart.js / Recharts
- Zustand

## Getting started

### Prerequisites

- Node.js LTS
- npm

### Install and run

```bash
git clone https://github.com/Harsha05-17/verse-hub-main.git
cd verse-hub-main
npm install
npm run dev
```

Use the local URL printed by Vite.

## Available scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production frontend build |
| `npm run build:dev` | Build using development mode |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |

## Repository layout

- `src/` — frontend source, components, hooks, layout, and backend-related code
- `public/` — static assets
- `index.html` — Vite HTML entry point

## Security notice

A SQLite database file is currently tracked in this repository. A database committed to a public repository can expose personal or operational data. Do not put real user records, credentials, session data, or private information in a public repository.

Before using this project with real data:
1. Determine whether the tracked database contains personal, confidential, or otherwise sensitive information.
2. If it does, remove it from the current repository revision and rotate any credentials it contains; removing a file from the latest commit does not erase it from Git history.
3. If sensitive data was ever committed, consider the data exposed and follow GitHub's guidance for sensitive-data removal from repository history.
4. Use a synthetic, empty database or documented migration/seed scripts instead.
5. Keep database files and environment secrets out of Git.

## Project status

This repository is documented as a prototype. Confirm the backend implementation, database schema, authentication, authorization, validation, and tests before deploying it or describing it as production-ready.

## License

No open-source license is declared here. Do not assume the repository is licensed for reuse.
