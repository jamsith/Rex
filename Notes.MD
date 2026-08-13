# Rex — Project Notes

Tracking important decisions, configuration, and environment details for the Rex monorepo.

## Stack

| Layer | Choice |
|-------|--------|
| Backend | Java 21, Spring Boot 3.3, JPA, PostgreSQL |
| Frontend | React 18, Vite, TypeScript, React Router |
| Auth | Keycloak 26 (OIDC + JWT) |
| Containers | Docker multi-stage API image, docker-compose |
| CI | GitHub Actions |

## Monorepo Layout

```
backend/     Spring Boot API
frontend/    React SPA
keycloak/    Realm export for local dev
k8s/         Optional Kubernetes manifests
```

## Database

- **Database name:** `rex`
- **Default credentials (local/dev only):** `rex` / `rex`
- **Docker hostname:** `postgres` (profile `docker`)
- **Local hostname:** `localhost` (default profile)

## API

- Base path: `/api/recommendations`
- All endpoints require JWT (Keycloak) except actuator health
- `userId` on each recommendation comes from JWT `sub` claim

## Keycloak

- **Realm:** `rex`
- **Frontend client:** `rex-frontend` (public, PKCE, standard flow)
- **Redirect URIs:** `http://localhost:5173/*`
- **Web origins:** `http://localhost:5173`
- **Issuer (browser):** `http://localhost:8180/realms/rex`
- **Issuer (API in Docker):** `http://keycloak:8080/realms/rex`
- **Admin console:** `http://localhost:8180` (admin / admin — dev only)
- **Test user:** `demo` / `demo`

Self-registration is enabled. New users click **Create account** on the login page and complete signup in Keycloak. New accounts automatically receive the `user` realm role.

Realm config is imported from `keycloak/realm-export.json` on first startup. If Keycloak was already running, reset it to pick up registration changes:

```bash
docker-compose down -v && docker-compose up --build
```

## JWT Issuer URL Notes

Browsers and the React app talk to Keycloak at `localhost:8180`. The Spring API inside Docker validates tokens using:

- **issuer-uri:** `http://localhost:8180/realms/rex` (must match the `iss` claim in tokens)
- **jwk-set-uri:** `http://keycloak:8080/realms/rex/protocol/openid-connect/certs` (internal JWK fetch)

Keycloak is configured with `KC_HOSTNAME=localhost` and `KC_HOSTNAME_PORT=8180` so tokens issued to the SPA remain valid.

## User ID from JWT

Recommendations are scoped to the authenticated user via `CurrentUserService`:

1. Prefer JWT `sub` claim
2. Fall back to `preferred_username` if `sub` is absent

The Keycloak client includes the `openid` scope in `keycloak/realm-export.json` so tokens include `sub`.

## Testing

- **Default (`test` profile):** in-memory H2 database — runs without Docker
- **Optional (`testcontainers` profile):** PostgreSQL via Testcontainers for CI-style fidelity

```bash
cd backend && mvn test
cd backend && mvn test -Dspring.profiles.active=test,testcontainers
```

## Local Development

### Full stack (Docker)

```bash
docker compose up --build
```

- API: http://localhost:8080
- Keycloak: http://localhost:8180
- Postgres: localhost:5432

### Frontend dev server (against Docker API)

```bash
cd frontend && npm install && npm run dev
```

Set `VITE_KEYCLOAK_URL=http://localhost:8180` and `VITE_API_URL=http://localhost:8080`.

### Backend only (IDE)

Start Postgres: `docker compose up postgres -d`

Run Spring Boot with default profile (connects to localhost:5432).

## Decisions Log

| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-08-09 | Monorepo with `backend/` + `frontend/` | Single portfolio piece, shared compose/CI |
| 2026-08-09 | Keycloak over Cognito | Matches JD; runs fully local in Docker |
| 2026-08-09 | Single `Recommendation` entity with `type` enum | Simple CRUD MVP; easy to extend |
| 2026-08-09 | Keycloak on port 8180 | Avoid port conflict with Spring API on 8080 |
| 2026-08-09 | Stub userId removed in Phase 3 | All queries scoped to JWT `sub` |
| 2026-08-09 | H2 for default tests; Testcontainers optional | Local tests run without Docker |
| 2026-08-09 | Docker JWT: issuer-uri + jwk-set-uri split | Fixes SPA token validation in API container |
| 2026-08-11 | Keycloak self-registration enabled | Users create credentials via Keycloak registration flow |

## Future (Out of Scope for MVP)

- User friending
- Viewing other users' libraries
- Helm charts
- GHCR image push
