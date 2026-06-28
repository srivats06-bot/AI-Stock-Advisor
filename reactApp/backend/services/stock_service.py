import asyncio

from services.finnhub_service import (
    get_quote,
    get_company_profile,
    get_basic_fundamentals,
)


async def get_stock_details(ticker: str):

    quote, profile, financials = await asyncio.gather(
        get_quote(ticker),
        get_company_profile(ticker),
        get_basic_fundamentals(ticker),
    )
        

    metrics = financials["metric"]

    return {
        "ticker": ticker.upper(),

        "companyName": profile["name"],
        "industry": profile["finnhubIndustry"],
        "exchange": profile["exchange"],
        "logo": profile["logo"],

        "price": {
                "current": quote["currentPrice"],
                "change": quote["change"],
                "percentChange": quote["percentChange"],
                "dayHigh": quote["dayHigh"],
                "dayLow": quote["dayLow"],
                "open": quote["open"],
                "previousClose": quote["previousClose"],
            },

        "fundamentals": {
            "marketCap": metrics["marketCapitalization"],
            "peRatio": metrics["peBasicExclExtraTTM"],
            "eps": metrics["epsTTM"],
            "beta": metrics["beta"],
            "week52High": metrics["52WeekHigh"],
            "week52Low": metrics["52WeekLow"],
        },
    }