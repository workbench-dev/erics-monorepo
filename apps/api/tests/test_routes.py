import asyncio

import httpx
import pytest

from erics_api.app import app


async def get(path: str) -> httpx.Response:
    async with httpx.AsyncClient(
        transport=httpx.ASGITransport(app=app), base_url="http://testserver"
    ) as client:
        return await client.get(path)


@pytest.mark.parametrize(
    ("path", "body"),
    [
        ("/healthz", {"status": "ok"}),
        ("/api/hello", {"message": "Hello from FastAPI!"}),
    ],
)
def test_get_route(path: str, body: dict[str, str]) -> None:
    response = asyncio.run(get(path))

    assert response.status_code == 200
    assert response.json() == body
