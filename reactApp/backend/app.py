from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.stock import router as stock_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    stock_router,
    prefix="/stock",
    tags=["Stock"],
)