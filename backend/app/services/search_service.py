import requests

from app.core.config import settings


TAVILY_SEARCH_URL = "https://api.tavily.com/search"


def search_web(
    query: str,
    include_domains: list[str] | None = None,
    max_results: int = 5
) -> list[dict]:

    headers = {
        "Authorization": f"Bearer {settings.TAVILY_API_KEY}",
        "Content-Type": "application/json"
    }

    payload = {
        "query": query,
        "search_depth": "basic",
        "max_results": max_results
    }

    if include_domains:
        payload["include_domains"] = include_domains

    response = requests.post(
        TAVILY_SEARCH_URL,
        headers=headers,
        json=payload,
        timeout=30
    )

    response.raise_for_status()

    return response.json().get("results", [])