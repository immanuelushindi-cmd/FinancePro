# FinancePro — Personal Finance Dashboard

Bloomberg-inspired personal finance tracker. Log income and expenses, set monthly budgets, track savings goals, and visualise spending trends.

## Features
- Transaction ledger with income/expense categorisation
- Monthly budget monitoring with over-budget alerts
- Savings goals with progress tracking
- Financial summary (net worth, monthly totals, top spending categories)
- Custom categories with colours and icons
- JWT authentication

## Tech Stack
- **Frontend**: React 18 + TypeScript + Vite + IBM Plex Mono · **Backend**: Django 5 + DRF
- **Database**: PostgreSQL · **Queue**: Redis + Celery · **Deploy**: Docker

## Quick Start

```bash
cp backend/.env.example backend/.env   # edit with your values
docker compose up --build
# Frontend: http://localhost:5175   API: http://localhost:8000/api/
```

## Deploying (Railway + Netlify)
1. Deploy backend to Railway → set env vars from `.env.example`
2. Set `VITE_API_URL=https://your-backend.railway.app` in Netlify environment variables
3. Set `CORS_ALLOWED_ORIGINS=https://your-site.netlify.app` in Railway

## API Reference

### Auth
| POST | `/api/auth/register/` | POST | `/api/auth/login/` | GET/PATCH | `/api/auth/profile/` |

### Finance
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET/POST | `/api/categories/` | Manage categories |
| GET/POST | `/api/transactions/` | List/create transactions |
| GET/PUT/DELETE | `/api/transactions/<id>/` | Transaction detail |
| GET/POST | `/api/budgets/` | Monthly budgets |
| GET/POST | `/api/goals/` | Savings goals |
| GET/PUT | `/api/goals/<id>/` | Goal detail |
| GET | `/api/summary/` | Aggregated financial summary |

## Environment Variables
`SECRET_KEY` · `DEBUG` (False in prod) · `DB_*` · `REDIS_URL` · `ALLOWED_HOSTS` · `CORS_ALLOWED_ORIGINS`
