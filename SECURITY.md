# SECURITY.md

## Mandatory Endpoint Checklist
- [ ] Authentication checked before business logic runs.
- [ ] Authorization / tenant scope (RLS or `org_id` filter) enforced on every query.
- [ ] Input validated with Zod; reject unknown fields where appropriate.
- [ ] File uploads restrict MIME type, size limit, and sanitize filenames.
- [ ] Rate limiting applied to auth, OTP, and public form endpoints.

## Secrets & Logging
- Load all secrets from environment variables (Infisical / `.env`).
- Redact `authorization`, `cookie`, `password`, and tokens from logs.
