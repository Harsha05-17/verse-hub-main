# Verse Hub

**A React and TypeScript application prototype with a synthetic SQLite dataset for local development and demonstration.**

Verse Hub is a web application prototype built with React, TypeScript, and Vite. It includes frontend workflows and a tracked SQLite database that the repository owner has confirmed contains synthetic/demo records only.

## Project status

This repository is a prototype, not a production-ready institutional system. Confirm the backend implementation, database schema, authentication, authorization, validation, and test coverage before deploying it or connecting real users or records.

## Technology

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router
- TanStack Query
- Chart.js / Recharts
- Zustand
- SQLite demo database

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
- `facultyverse.db` — synthetic SQLite demonstration database

## Security and data handling

The currently tracked `facultyverse.db` contains synthetic/demo data only, as confirmed by the repository owner. Keep it synthetic. Never add real faculty/student records, credentials, session data, or private information.

Before using this project with real data:
1. Design and document the data model and retention requirements.
2. Add authentication and role-based authorization on the server, not only in the UI.
3. Validate and authorise every API operation.
4. Add tests for access control and data-handling boundaries.
5. Use migrations and reproducible seed scripts instead of committing a mutable database.
6. Review privacy, security, backup, and deployment controls.

If sensitive data is ever committed, treat it as exposed. Deleting a file from the latest revision does not remove it from Git history; follow GitHub's sensitive-data remediation guidance and rotate affected credentials.

## License

No open-source license is declared. Do not assume the repository is licensed for reuse.
