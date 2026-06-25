from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/stock/{ticker}")
def get_stock(ticker: str):
    return {
        "ticker": ticker.upper(),
        "price": 248.32,
        "marketCap": "231B",
        "peRatio": 27.3
    }