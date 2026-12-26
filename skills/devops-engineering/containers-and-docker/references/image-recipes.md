# Image recipes

Starting points. Match the versions to the project before using them.

## Python service

```dockerfile
# syntax=docker/dockerfile:1
FROM python:3.13-slim AS build
WORKDIR /app
RUN python -m venv /venv
COPY requirements.txt .
RUN --mount=type=cache,target=/root/.cache/pip /venv/bin/pip install -r requirements.txt

FROM python:3.13-slim
ENV PYTHONUNBUFFERED=1 PATH=/venv/bin:$PATH
RUN useradd --create-home --uid 10001 app
WORKDIR /app
COPY --from=build /venv /venv
COPY --chown=app:app . .
USER app
EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Both stages must use the same Python version, because the virtual environment points to it.

## Go service

```dockerfile
# syntax=docker/dockerfile:1
FROM golang:1.25 AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/app ./cmd/app

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=build /out/app /app
ENTRYPOINT ["/app"]
```

Distroless images have no shell; debug with a temporary container or the `:debug` variant.

## Compose for local development

```yaml
services:
  api:
    build: .
    ports: ["127.0.0.1:3000:3000"]
    environment:
      DATABASE_URL: postgres://app:local-only@db:5432/app
    depends_on:
      db:
        condition: service_healthy
  db:
    image: postgres:17
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: local-only
      POSTGRES_DB: app
    volumes: [db-data:/var/lib/postgresql/data]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d app"]
      interval: 5s
      timeout: 3s
      retries: 10
volumes:
  db-data:
```

- Services reach each other by service name (`db`) and container port.
- Publishing on `127.0.0.1` keeps the port off the local network.
- The version field at the top of Compose files is obsolete.
- PostgreSQL 18 images changed the data directory layout; read the image notes before a major upgrade.

## .dockerignore

```
.git
node_modules
dist
coverage
.venv
__pycache__
.env*
!.env.example
*.pem
*.key
Dockerfile*
compose*.yaml
```

## Building for another architecture

```bash
docker buildx build --platform linux/amd64,linux/arm64 -t registry.example.com/app:1.4.2 --push .
```

Tag images with the release version or commit SHA, so a rollback names an exact image.

## Sources

- Building best practices: https://docs.docker.com/build/building/best-practices/
- Build secrets: https://docs.docker.com/build/building/secrets/
- Compose startup order: https://docs.docker.com/compose/how-tos/startup-order/
