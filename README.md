# Rex

Rex is a full-stack web app for tracking movies, music, books, and other art you want to recommend. Users can log in, manage a personal recommendation library, and (in future phases) share with friends.

This repo is a **monorepo** built as a backend-learning and portfolio project.

## Tech Stack

| Layer | Technology |
|-------|------------|
| API | Java 21, Spring Boot 3.3, Spring Data JPA |
| Database | PostgreSQL 16 |
| Auth | Keycloak 26 (OAuth2 / OIDC + JWT) |
| Frontend | React 18, Vite, TypeScript, React Router |
| Containers | Docker, docker-compose |
| CI | GitHub Actions |
| Optional | Kubernetes manifests in `k8s/` |

## Project Structure

```text
Rex-BE/
├── backend/          Spring Boot REST API
├── frontend/         React SPA
├── keycloak/         Keycloak realm export for local dev
├── k8s/              Optional Kubernetes manifests
├── docker-compose.yml
├── Notes.MD          Architecture decisions and config reference
├── TODO.md           Implementation progress checklist
└── AGENTS.MD         Original project goals and learning objectives
```

## Features (MVP)

- Login / logout via Keycloak
- **Create account** — self-registration through Keycloak
- View your recommendation library
- Add, edit, and delete recommendations
- JWT-protected API with user-scoped data

**Planned:** friending other users and viewing shared libraries.

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) and Docker Compose
- [Node.js](https://nodejs.org/) 20+ (for frontend dev)
- [Java 21](https://adoptium.net/) and [Maven 3.9+](https://maven.apache.org/) (for backend dev and tests)

## Quick Start (Full Stack)

Start Postgres, Keycloak, and the API with one command:

```bash
docker compose up --build
```

| Service | URL |
|---------|-----|
| API | http://localhost:8080 |
| Keycloak | http://localhost:8180 |
| Postgres | localhost:5432 |

**Keycloak admin (dev only):** `admin` / `admin`  
**Test user:** `demo` / `demo`

New users can click **Create account** at http://localhost:5173/login to register (username, email, password).

Health check: http://localhost:8080/actuator/health

## Frontend Development

Run the React dev server against the Docker-backed API and Keycloak:

```bash
cd frontend
cp .env.example .env   # optional — defaults match local Docker setup
npm install
npm run dev
```

App: http://localhost:5173

Environment variables (see `frontend/.env.example`):

| Variable | Default |
|----------|---------|
| `VITE_API_URL` | `http://localhost:8080` |
| `VITE_KEYCLOAK_URL` | `http://localhost:8180` |
| `VITE_KEYCLOAK_REALM` | `rex` |
| `VITE_KEYCLOAK_CLIENT_ID` | `rex-frontend` |

## Backend Development

Start only Postgres:

```bash
docker compose up postgres -d
```

Run the API from your IDE or terminal (default profile connects to `localhost:5432`):

```bash
cd backend
mvn spring-boot:run
```

Spring profiles:

- **default** — local Postgres on `localhost:5432`, Keycloak issuer at `http://localhost:8180/realms/rex`
- **docker** — used by the API container; Postgres host `postgres`, Keycloak issuer `http://keycloak:8080/realms/rex`

## API

Base path: `/api/recommendations`

All endpoints require a valid JWT unless noted. Data is scoped to the authenticated user's Keycloak `sub` claim.

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/recommendations` | List current user's recommendations |
| `GET` | `/api/recommendations/{id}` | Get one recommendation |
| `POST` | `/api/recommendations` | Create a recommendation |
| `PUT` | `/api/recommendations/{id}` | Update a recommendation |
| `DELETE` | `/api/recommendations/{id}` | Delete a recommendation |
| `GET` | `/actuator/health` | Health check (no auth) |

**Example request body:**

```json
{
  "title": "Blade Runner",
  "type": "MOVIE",
  "creator": "Ridley Scott",
  "notes": "Neo-noir classic"
}
```

`type` must be one of: `MOVIE`, `MUSIC`, `BOOK`, `OTHER`.

## Authentication

- Keycloak realm: `rex`
- Frontend client: `rex-frontend` (public, PKCE)
- Realm config is imported from `keycloak/realm-export.json` on Keycloak startup

The React app obtains a token from Keycloak and sends `Authorization: Bearer <token>` to the API. See [Notes.MD](Notes.MD) for issuer URL details between Docker and browser contexts.

## Testing

**Backend** (uses in-memory H2 by default — no Docker required):

```bash
cd backend
mvn test
```

Optional PostgreSQL Testcontainers profile (requires Docker):

```bash
mvn test -Dspring.profiles.active=test,testcontainers
```

**Frontend:**

```bash
cd frontend
npm run build
```

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs on push and pull requests:

1. Backend — `mvn test`
2. Frontend — `npm ci && npm run build`
3. Docker — build API image

## Kubernetes (Optional)

Basic manifests are in `k8s/manifests.yaml` (namespace, Postgres StatefulSet, API Deployment + LoadBalancer Service). Build and tag the API image locally before applying:

```bash
docker build -t rex-api:latest ./backend
kubectl apply -f k8s/manifests.yaml
```

## Documentation

| File | Purpose |
|------|---------|
| [Notes.MD](Notes.MD) | Decisions, env vars, Keycloak notes — update as config changes |
| [TODO.md](TODO.md) | Phase-by-phase progress checklist |
| [AGENTS.MD](AGENTS.MD) | Original learning goals and technology list |

## Roadmap

- [ ] User friending
- [ ] View other users' libraries
- [ ] Push Docker images to GHCR
- [ ] Helm chart

---

*Keep this README updated as the project evolves — especially Quick Start, API, and Roadmap sections.*
