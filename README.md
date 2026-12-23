# RTC Knowledge Services — Corporate Website Starter

Production-oriented starter for **RTC Knowledge Services Private Limited**: Next.js frontend and Django REST Framework backend. This is a code starter, not a live production deployment. Business copy and contact details require owner confirmation.

## Stack

- Frontend: Next.js App Router, React, TypeScript, Tailwind CSS
- Backend: Django, Django REST Framework, django-cors-headers
- Database: PostgreSQL (Docker), SQLite fallback for quick local testing
- Admin: Django admin for services, career postings and inquiries

## Quick start with Docker

Install Docker Desktop and Docker Compose. Then from this folder:

```bash
cp .env.example .env
docker compose up --build -d
docker compose exec backend python manage.py createsuperuser
```

Visit:

- Website: http://localhost:3000
- Backend health: http://localhost:8000/api/health/
- Admin: http://localhost:8000/admin/
- Services API: http://localhost:8000/api/services/
- Inquiry API: POST http://localhost:8000/api/inquiries/

`docker compose up` automatically applies database migrations and seeds three sample service records. The seed command is idempotent.

## Without Docker

Backend (Python 3.11+ recommended):

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_services
python manage.py createsuperuser
python manage.py runserver
```

Frontend (Node.js 20.9+):

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

The backend defaults to SQLite if `POSTGRES_DB` is not set. Keep Django on port 8000 and Next.js on 3000 for the provided local settings.

## Endpoints

| Method | URL | Use |
| --- | --- | --- |
| GET | `/api/health/` | Health check |
| GET | `/api/services/` | Published services |
| GET | `/api/jobs/` | Published vacancies |
| GET | `/api/articles/` | Published insights |
| GET | `/api/articles/<slug>/` | One published insight |
| POST | `/api/inquiries/` | Contact and proposal requests |
| GET | `/admin/` | Staff-only content and lead management |

Example contact request:

```json
{"name":"Example Client","email":"client@example.com","company":"Example Ltd","country":"Canada","service":"kpo","message":"Please contact us about research support.","website":""}
```

The `website` field is a spam honeypot. The form also applies basic validation and throttling; production should add perimeter anti-abuse protection and email delivery.

## Before public launch

1. Replace sample content, logo and placeholder contact information with verified RTC details.
2. Set strong `DJANGO_SECRET_KEY`, `DJANGO_DEBUG=0`, correct `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, and CSRF trusted origins.
3. Configure HTTPS, reverse proxy, deployment platform, backups and monitoring.
4. Configure transactional email and consent/privacy notices appropriate to client regions.
5. Run full integration, security, accessibility and load tests.
6. Keep UBTAP AI processing as a **separate future service**; the website only presents its concept.

## Production-oriented additions (v2)

- Django runs behind Gunicorn instead of the development server in the example production configuration.
- Static assets are handled with WhiteNoise; debug mode is disabled; a secret key is mandatory.
- Published insights can be managed through Django Admin; drafts stay private.
- Separate example production Compose file and a GitHub Actions CI workflow are included.
- Frontend includes an Insights listing/detail and a clearly marked **draft** privacy notice.
- Automated backend API tests and frontend type/build checks are available.

**Important:** This source is *production-oriented*, not a fully certified or launched production system. The supplied Docker Compose production file does not provide a public HTTPS ingress, managed backups, secrets management, deployment rollback or incident monitoring. Before handling real international client data, commission security and privacy reviews and verify the company's legal details.

### Production Compose reference

Copy `.env.production.example` to `.env.production`, change **all** placeholder credentials, domains and URLs, then review the deployment topology. For example:

```bash
docker compose --env-file .env.production -f docker-compose.prod.example.yml config
docker compose --env-file .env.production -f docker-compose.prod.example.yml up --build -d
```

Both services are deliberately exposed only to the Docker network in this reference. Configure a trusted TLS reverse proxy to route the website and backend under your actual domains before external access. Only set `TRUST_PROXY_HEADERS=1` when the proxy overwrites incoming forwarded headers and prevents direct untrusted access to the backend. Enable HSTS only after verifying HTTPS behavior. Use an external managed database and backups for serious production workloads.

The public API URL used by the frontend is compiled into the client-side build; set `NEXT_PUBLIC_API_URL` before building. Do not put secrets into `NEXT_PUBLIC_*` variables.

### Production follow-up checklist

- [ ] Verify business registration details, real service claims, logo and approved copy
- [ ] Finalize privacy policy, cookie controls (if tracking), retention and data handling terms
- [ ] Configure domain, TLS certificate, reverse proxy and tested security headers
- [ ] Configure mail provider, lead notifications, SPF/DKIM/DMARC
- [ ] Add durable distributed request throttling and perimeter anti-bot controls
- [ ] Set up database backups, restore drills, audit logs and monitoring
- [ ] Run accessibility, functional, end-to-end and penetration testing
- [ ] Pin and regularly update dependencies; scan vulnerabilities and secrets
- [ ] Review staffing/permissions and define incident response ownership

## Layout

`frontend/` is independently deployable. `backend/` is independently deployable. `docker-compose.yml` is local development orchestration only.

