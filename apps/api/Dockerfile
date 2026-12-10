FROM ghcr.io/astral-sh/uv:0.12.23 AS uv
FROM python:3.12-slim

COPY --from=uv /uv /usr/local/bin/uv
WORKDIR /app
COPY apps/api/pyproject.toml apps/api/uv.lock ./
RUN uv sync --locked --no-dev --no-install-project
COPY apps/api/src ./src
RUN uv sync --locked --no-dev --no-editable

USER 10001:10001
EXPOSE 8000
CMD [".venv/bin/uvicorn", "erics_api.app:app", "--host", "0.0.0.0", "--port", "8000"]
