# Rex — Progress Checklist

Use this file to track implementation progress and pick up where you left off.

## Phase 0 — Scaffolding

- [x] Create Notes.MD
- [x] Create TODO.md
- [x] Add root .gitignore
- [x] Initialize Spring Boot backend under `backend/`
- [x] Initialize React + Vite + TypeScript under `frontend/`

## Phase 1 — Backend CRUD

- [x] Recommendation entity + enum type
- [x] JPA repository with user-scoped queries
- [x] DTOs + validation
- [x] Service layer
- [x] REST controller
- [x] Global exception handler
- [x] Tests (JUnit + Testcontainers Postgres)

## Phase 2 — Docker

- [x] Multi-stage backend Dockerfile
- [x] docker-compose.yml (postgres + api)
- [x] Spring profiles (default + docker)
- [x] Health checks and startup ordering

## Phase 3 — Keycloak + JWT

- [x] Keycloak service in compose
- [x] Realm export (`keycloak/realm-export.json`)
- [x] Spring Security OAuth2 resource server
- [x] User-scoped queries from JWT `sub`
- [x] Security integration tests

## Phase 4 — React Client

- [x] Keycloak JS integration
- [x] React Router pages (library, create, edit)
- [x] Authenticated API client
- [x] Basic CRUD UI
- [x] CORS configuration

## Phase 5 — CI

- [x] GitHub Actions: backend test
- [x] GitHub Actions: frontend build
- [x] GitHub Actions: Docker image build

## Phase 6 — Kubernetes (Optional)

- [x] Basic k8s manifests (Deployment + Service for API, Postgres StatefulSet)

## Future

- [ ] User friending
- [ ] View other users' libraries
- [ ] Push Docker images to GHCR
- [ ] Helm chart
