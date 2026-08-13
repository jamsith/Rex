This project is to build a small web app that will help me learn backend technologies. Below is a list of technologies that I want to incorporate into building this app. If possible, I would like to try and make this app mono-repo, but if not help me with that. I would like you to create a Notes.MD markdown that we can use to track important information and decisions that are made. I would also like you to create me a todo task list so we can track the steps of what was done and be able to benchmark progress and also pick up from where we leave off. Please ask me clarifying questions as needed. I welcome any suggestions along the way. Let me know if any of these technologies don't work with this plan. A rough description of the app is below. 

Rex: A web app where a user can track movies/music/books and other peices of art that they would like to recommend to other users. The basic starting point would be for a user to be able to log in/out, view their existing list/library of recommendations, add/edit/delete recommendations. This is the extent of the intial goal of this app, later I would like to add friending other users and viewing other's libraries.

- Spring Boot API + PostgreSQL + JPA (ORM)
- Build a small CRUD API.
- Entities, repositories, REST controllers, validation, basic tests.
- Suggested path: Spring Boot Guides — Building a RESTful Web Service then Accessing Data with JPA.
- Dockerize it — covers containerization requirement language

- Multi-stage Dockerfile for the API; docker-compose with Postgres.
- Run locally with one docker compose up.
- Suggested: Docker’s Node/Java multi-stage pattern + compose for DB.
- React-router client against that API — full-stack story in one portfolio piece

- Login flow; at least authenticated or token-based calls.
- Shows client + server + data tiers.
- OAuth2 / OIDC (Keycloak or Cognito overlap)

- Protect the Spring API with JWT; React app gets a token.
- Keycloak in Docker is closest to the JD; Cognito is fine if faster given your experience.
- Goal: say “implemented OAuth2/OIDC-protected API + client,” not “years of Keycloak.”
- CI pipeline — GitHub Actions

- On push: build, test, build Docker image.
- Optional: push to GHCR. Maps to “CI/CD + CM best practices.”
Only if time — light Kubernetes

Minikube/kind: deploy the API + Postgres (or external DB), one simple Deployment + Service.
Helm only if the above is easy; don’t block the application on Helm.
Skip for now (low ROI before submit): Kafka, Quarkus, OpenFaaS, MinIO, Anaconda, Kibana deep dives. Mention willingness to learn in the interview.

