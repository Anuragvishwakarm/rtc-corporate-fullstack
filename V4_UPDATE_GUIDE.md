# RTC Website V4 — Company Identity & Services Expansion

This package combines the prior RTC V3.4 frontend/backend starter with V4 pages. The aim is to preserve the existing contact form, RFP, careers, insights, DRF endpoints, inquiry data and Django Admin dashboard.

## What changed
- New homepage, About, Services, Admissions, Accounting, IT, Agentic AI, KPO, Transaction Processing, Industries and How We Work pages.
- Shared V4 UI components, responsive CSS and updated navigation/footer.
- Added `admissions`, `accounting`, `it` service categories to the Django `Service` and `Inquiry` choice fields (additive schema migration `0005_expand_rtc_business_categories`).
- Optional non-destructive `seed_rtc_v4` command creates unpublished draft service records without overwriting existing Admin edits.
- Company profile fields for branding/copy live in `frontend/src/lib/rtc-v4.ts` and must be verified before launch.

## Recommended installation: patch ZIP (copy/paste)
1. Back up your existing project and PostgreSQL database before replacing files.
2. Extract `RTC_Website_V4_Copy_Paste_Update.zip` into a temporary location.
3. Copy its `frontend` and `backend` folders INTO `D:\ANURAG\rtc-corporate-fullstack\` and merge/replace matching files. **Do not delete your existing folders.**
4. Do NOT overwrite `.env` or delete Docker volumes.
5. From PowerShell project root run: `docker compose up -d --build`
6. Verify: `docker compose exec backend python manage.py showmigrations core`
7. If `0005` is not applied, run: `docker compose exec backend python manage.py migrate`
8. Optional draft records: `docker compose exec backend python manage.py seed_rtc_v4`
9. Verify: `docker compose exec backend python manage.py check` and `docker compose exec backend python manage.py makemigrations --check --dry-run`, then `docker compose exec backend python manage.py test core`.
10. Browse `/`, `/about`, `/services`, `/services/admissions`, `/services/accounting`, `/services/technology`, `/services/agentic-ai`, `/how-we-work`, `/contact`, `/request-proposal`.

**Do not use** `docker compose down -v` unless you intentionally want to delete the database volume.

## Full project archive
`RTC_Website_V4_Complete_Fullstack.zip` includes the assembled backend/frontend code, Docker configuration and README, but does not include secrets or live database data. For an existing project, use the smaller copy/paste patch.

## Content accuracy
RTC's admissions and accounting business areas follow user-provided public listing context. IT is labeled expanding. Agentic AI/UBTAP is proposed/R&D. Specific service sub-offerings are illustrative and require RTC confirmation before public launch. No clients, certifications, case results or production AI capabilities are invented.

## Production note
This remains a local development codebase. Before launching publicly, address configuration secrets, consent/privacy, rate limits, dependency vulnerabilities, HTTPS, backups, deployment architecture and security testing.
