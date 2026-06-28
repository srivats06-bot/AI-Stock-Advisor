from fastapi import APIRouter
from services.stock_service import get_stock_details

router = APIRouter()

@router.get("/{ticker}")
async def stock(ticker: str):
    return await get_stock_details(ticker)