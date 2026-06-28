import httpx
import asyncio
from config import FINNHUB_API_KEY

BASE_URL = "https://finnhub.io/api/v1"


async def get_quote(ticker: str):
    async with httpx.AsyncClient(timeout=30.0) as client:
        response = await client.get(
            f"{BASE_URL}/quote",
            params={
                "symbol": ticker,
                "token": FINNHUB_API_KEY,
            },
        )

        data = response.json()

        return {
            "ticker": ticker.upper(),
            "currentPrice": data["c"],
            "change": data["d"],
            "percentChange": data["dp"],
            "dayHigh": data["h"],
            "dayLow": data["l"],
            "open": data["o"],
            "previousClose": data["pc"],
            "timestamp": data["t"],
        }
    
async def get_company_profile(ticker: str):
    async with httpx.AsyncClient(timeout=30.0) as client:
        response = await client.get(f"{BASE_URL}/stock/profile2", params={"symbol": ticker, "token": FINNHUB_API_KEY,
            },
        )

        return response.json()
    

async def get_basic_fundamentals(ticker : str):
    async with httpx.AsyncClient(timeout = 30.0) as client:
        response = await client.get(f"{BASE_URL}/stock/metric", params={"symbol": ticker, "metric": all, "token": FINNHUB_API_KEY,
        },)
        return response.json();

