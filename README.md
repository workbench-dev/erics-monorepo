# erics-monorepo

An Nx workspace with a FastAPI service (`apps/api`), a React SPA with Tailwind CSS and Flowbite (`apps/web`), and a local PostgreSQL project (`infra/db`). The starter API routes don't depend on PostgreSQL.

## Set up PostgreSQL credentials

Before starting PostgreSQL, copy `.env.example` to a new `.env` in the repo root and set a non-empty `POSTGRES_PASSWORD`. You can also set `POSTGRES_USER` and `POSTGRES_DB`. The `.env` file is ignored by Git and excluded from Docker builds. PostgreSQL uses these settings to initialize a fresh volume; editing `.env` won't change an existing database or role.

## Run all three services in Docker

Requires Docker with Compose v2.20 or newer. From the repo root:

```sh
docker compose up --build --wait
curl --fail http://127.0.0.1:8080/api/hello
```

Open [http://127.0.0.1:8080](http://127.0.0.1:8080). Nginx serves the SPA and forwards `/api/` to FastAPI on the Compose network. The API is not published directly; PostgreSQL is bound to `127.0.0.1:5432`. `docker compose stop` stops all services without deleting PostgreSQL data.

## Develop with Nx and hot reload

Requires Node.js 24 with npm, Python 3.12 or newer, and `uv`. Docker is needed only if you also run PostgreSQL. Install from the repo root:

```sh
npm ci
uv sync --locked --project apps/api
```

Start PostgreSQL with `npx nx run db:start`. In separate terminals, run:

```sh
npx nx run api:dev
npx nx run web:dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173). Vite forwards `/api` to FastAPI at `127.0.0.1:8000`:

```sh
curl --fail http://127.0.0.1:8000/healthz
curl --fail http://127.0.0.1:5173/api/hello
```

Use `npx nx run db:status` to inspect PostgreSQL and `npx nx run db:stop` to stop only the database. To verify password authentication through the published port, run `psql` from your host, not from inside the `db` container:

```sh
psql -X -h 127.0.0.1 -p 5432 -U monorepo -d monorepo -W -v ON_ERROR_STOP=1 -c 'SELECT 1'
```

Enter `POSTGRES_PASSWORD` at the prompt. If you changed `POSTGRES_USER` or `POSTGRES_DB`, use those values for `-U` and `-d`.

## Build and test

```sh
npx nx run-many -t test build -p api web
```

Builds write the Python distributions to `apps/api/dist` and the static assets to `apps/web/dist`. If you host the static assets outside the provided Docker setup, route `/api/` to FastAPI on the same origin.

On pull requests, the **Compose smoke test** in GitHub Actions builds and starts the full stack, checks the SPA and API proxy, and tests PostgreSQL password authentication through the published port.
