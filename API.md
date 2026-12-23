# API.md

## Conventions
- Base URL: `/api/v1`
- Payload & query keys: `snake_case`
- Standard response: `{ "data": ..., "error": null, "meta": {} }`
- Standard error: `{ "data": null, "error": { "code": "...", "message": "..." }, "meta": {} }`

## Endpoints
| Method | Path | Auth | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Public | DB + storage health check |
| `POST` | `/auth/login` | Public | Issue session / token |
| `GET` | `/items` | Bearer / Cookie | List items (paginated) |
