# Verse Hub

**A React and TypeScript application prototype with a synthetic SQLite dataset and a separately testable Flask API example.**

Verse Hub is a web application prototype built with React, TypeScript, and Vite. The repository includes frontend workflows and a minimal Flask API demonstrating authentication and user-scoped data access.

## Project status

This repository is a prototype, not a production-ready institutional system. Do not connect real faculty/student records or deploy it for real users without a security, privacy, operational, and accessibility review.

## Technology

- React 18, TypeScript, Vite, Tailwind CSS
- React Router, TanStack Query, Chart.js / Recharts, Zustand
- Flask, Flask-JWT-Extended, SQLite
- pytest, GitHub Actions

## Getting started

### Frontend

Requirements: Node.js 20.19.1+ and npm.

```bash
git clone https://github.com/Harsha05-17/verse-hub-main.git
cd verse-hub-main
npm ci
npm run dev
```

### Flask API (local demonstration only)

Requirements: Python 3.12+.

**Windows PowerShell**
```powershell
cd src/backend
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
$env:JWT_SECRET_KEY = python -c "import secrets; print(secrets.token_urlsafe(48))"
$env:CORS_ORIGINS = "http://localhost:5173"
python app.py
```

**macOS / Linux**
```bash
cd src/backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
export JWT_SECRET_KEY="$(python -c 'import secrets; print(secrets.token_urlsafe(48))')"
export CORS_ORIGINS="http://localhost:5173"
python app.py
```

The API listens on `127.0.0.1:5000` by default. It uses a local SQLite file. The database path can be overridden with `DATABASE_PATH`.

## Available commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the frontend |
| `npm run lint` | Run ESLint |
| `cd src/backend && pytest -q` | Run Flask API tests |

## Backend security baseline

The Flask example is intentionally limited and is not a production identity service. Its current safeguards include:

- Startup fails when `JWT_SECRET_KEY` is missing; there is no hard-coded production fallback.
- CORS is restricted to configured origins (localhost Vite by default).
- Passwords are stored as Werkzeug password hashes, not plaintext.
- Legacy plaintext password values are hashed during database initialization and then blanked in the legacy column.
- Public registration always assigns the `faculty` role; clients cannot self-assign privileged roles.
- Login responses contain only public user fields and never serialize password columns.
- JWTs have a short configured lifetime; protected routes scope attendance and feedback to the authenticated user.
- Request bodies, dates, attendance states, feedback lengths, and ratings are validated.
- SQLite connections are closed and transactions are rolled back on exceptions.

The Supabase demonstration route was removed because the previous implementation required Supabase credentials during module import and could prevent the local API from starting when those values were absent.

### Important deployment limitations

This API is a learning prototype, not a production-ready authentication service. Before any real deployment, add and independently review rate limiting and abuse controls, HTTPS and secure deployment configuration, account recovery and token revocation, administrator provisioning, audit logging, formal database migrations, backup/restore procedures, and a complete authorization policy. Run a privacy and threat-model review. Never use the included synthetic database with real people or institutional data.

If a credential was ever committed, treat it as exposed. Deleting it from the latest revision does not remove it from Git history; rotate the credential and assess the affected service.

## Data handling

The tracked SQLite file is synthetic demonstration data only. Keep it synthetic. Never add real faculty/student records, credentials, session data, or private information. Prefer disposable local databases for development and do not commit a live database.

## Quality checks

GitHub Actions runs the frontend production build and ESLint, Python backend regression tests, CodeQL analysis for JavaScript/TypeScript and Python, and a weekly npm audit that fails on any known vulnerability. The current main dependency graph passes the zero-vulnerability audit gate. A passing test suite does not certify the full frontend/backend integration or production security.

## License

No open-source license is declared. Do not assume the repository is licensed for reuse.
