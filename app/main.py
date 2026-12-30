from fastapi import FastAPI

from app.routers import expenses, users
from app.database.connection import Base, engine
from app import models
from fastapi.middleware.cors import CORSMiddleware

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(expenses.router)
app.include_router(users.router)


@app.get("/")
def home():
    return {"message": "Personal Finance Tracker API"}
