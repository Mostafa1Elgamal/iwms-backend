# IWMS Backend

[![CI](https://github.com/Mostafa1Elgamal/iwms-backend/actions/workflows/ci.yml/badge.svg)](https://github.com/Mostafa1Elgamal/iwms-backend/actions/workflows/ci.yml)

REST API for the **Integrated Workshop Management System (IWMS)** — the backend that powers the dashboard in the companion [IWMS frontend repository](https://github.com/Mostafa1Elgamal/IWMS). It manages the day-to-day data of a workshop: job orders, inventory, production, invoices, customers, attendance, and reports.

## Tech stack

- **Node.js + Express** — HTTP API (`server.js` entry point)
- **MongoDB + Mongoose** — data models in `src/models/`
- **JWT + bcryptjs** — authentication and password hashing
- **dotenv** — environment configuration (see `.env.example`)

## API surface

| Base path | Area |
| --- | --- |
| `GET /` | Health check (`IWMS is running`) |
| `/api/auth` | Register / login |
| `/api/job-orders` | Job orders |
| `/api/inventory` | Inventory items |
| `/api/production` | Production records |
| `/api/invoices` | Invoices |
| `/api/reports` | Reports |
| `/api/customer` | Customers |
| `/api/attendance` | Employee attendance |

## Running locally

Prerequisites: Node.js 18+ and a MongoDB database (local or Atlas).

```bash
npm install
cp .env.example .env   # set MONGO_URL and a real JWT_SECRET
npm run dev            # nodemon, http://localhost:5000
# or
npm start
```

Then start the [IWMS frontend](https://github.com/Mostafa1Elgamal/IWMS), which expects this API at `http://localhost:5000` by default.

## Environment variables

Documented in [`.env.example`](.env.example): `PORT`, `MONGO_URL`, `JWT_SECRET`. Never commit a real `.env` file.

## Tests & CI

```bash
node --test tests/   # smoke tests, no database needed
```

GitHub Actions ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) syntax-checks the sources and runs the smoke tests on every push to `main` and on pull requests.

## Roadmap

- [ ] Integration tests for the main routes against a test database
- [ ] Request validation and a shared error handler
- [ ] Deploy a public demo together with the frontend

## Live demo

- Frontend: https://iwms-wheat.vercel.app
- Backend API: https://iwms-api.vercel.app (health: https://iwms-api.vercel.app/api/health)
- Hosting: Vercel Hobby (free, no card) for frontend and Express API; MongoDB Atlas free cluster.



