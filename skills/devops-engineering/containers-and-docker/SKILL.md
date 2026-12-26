---
name: containers-and-docker
description: Builds small, secure and reproducible container images and Compose environments, and diagnoses container failures. Use when writing or reviewing a Dockerfile, .dockerignore or compose file, when an image is large, slow to build or runs as root, or when a container exits, fails its health check or cannot reach another service. To decide whether a project needs containers at all, use devops-engineer.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: domain
---

# Containers and Docker

## Overview

An image should hold what the application needs to run and nothing else, build the same way everywhere, and stop cleanly. Most container problems come from four causes: a poor layer order, too much in the final image, a process that ignores signals, or state kept inside the container.

## When to Use

- Writing or reviewing a Dockerfile or Compose file
- Slow builds, large images or vulnerability findings
- A container that restarts, hangs on shutdown or cannot connect

**When NOT to use:** a platform that builds from source already covers the project (see `devops-engineer`), or the question is about cloud resources (`infrastructure-as-code`).

## Process

1. **Read the project.** Runtime version, lockfile, build output, port, writable paths, how it reads configuration.
2. **Write `.dockerignore` first.** Exclude `.git`, dependencies, build output, `.env*` and keys.
3. **Order layers by how often they change.** Base, system packages, dependency manifests, install, source.
4. **Split build and runtime** with a multi-stage build.
5. **Harden the runtime stage.** Non-root user, no build tools, no secrets.
6. **Build, run and prove it** with the checks below.

## Reference Dockerfile (Node.js service)

```dockerfile
# syntax=docker/dockerfile:1
FROM node:24-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:24-slim
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
COPY --chown=node:node package.json ./
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]
```

Use the runtime version the project declares. Python, Go and Compose versions: [Image recipes](references/image-recipes.md).

## Rules

- **Pin the base.** At least a specific version tag, never `latest`. Pin by digest when builds must be identical, with a bot to update it.
- **Secrets never enter a layer.** `ARG`, `ENV` and copied files stay in the image or its history even if deleted later. Use `RUN --mount=type=secret,id=npmrc,target=/root/.npmrc`.
- **Exec form for `CMD` and `ENTRYPOINT`.** The shell form puts a shell at PID 1, which may not forward `SIGTERM`, so the container is killed after the grace period. The application must also handle the signal.
- **Listen on `0.0.0.0`.** A process bound to `127.0.0.1` cannot be reached from outside its container.
- **One main process per container.** Logs go to stdout and stderr.
- **State lives in volumes or services**, never in the writable layer.
- **Choose slim over Alpine by default.** Alpine uses musl, which can break or slow native modules and Python wheels.
- **Set memory and CPU limits** where the container runs.

## Diagnosis

| Symptom | Check | Usual cause |
|---|---|---|
| Exits at once | `docker logs`, `docker inspect -f '{{.State.ExitCode}}'` | Missing configuration, or the main process ended |
| Exit code 137 | `docker inspect -f '{{.State.OOMKilled}}'` | Out of memory, or killed after ignoring SIGTERM |
| Exit code 126 or 127 | Entry point path and permissions | Not executable, not found, or CRLF line endings |
| `exec format error` | `docker image inspect -f '{{.Architecture}}'` | Image built for another CPU architecture |
| Connection refused between services | Host name and bind address | Used `localhost` instead of the service name |
| Every build reinstalls dependencies | Layer order | Source copied before the install step |
| Permission denied on a volume | User ID and folder owner | Root-owned volume with a non-root user |

Read the logs before changing the Dockerfile.

## Safety

`docker compose down -v`, `docker volume rm` and `docker system prune --volumes` delete data. List what they would remove and ask before running them. Mounting `/var/run/docker.sock` gives the container control of the host.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "I delete the secret in the next layer" | It is still in the previous one |
| "Root is fine, it's a container" | It makes any escape or mounted path far worse |
| "`depends_on` makes it wait" | Only for start order, unless it has `condition: service_healthy` |

## Verification

- [ ] The image builds from a clean checkout, and a source-only change reuses the dependency layer
- [ ] `docker run --rm IMAGE id -u` does not print `0`
- [ ] `docker history --no-trunc IMAGE` shows no secrets, and a scan of the files does not either (for example `trivy image --scanners secret IMAGE`)
- [ ] `docker stop` ends in under 10 seconds with a clean exit
- [ ] The service answers from outside the container
- [ ] The final image has no compiler, test files or `.git`
- [ ] A vulnerability scan ran, and reachable high findings are fixed or recorded
