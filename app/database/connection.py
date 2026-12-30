import os

from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase

load_dotenv()

database_username = os.getenv("DB_USERNAME")
database_password = os.getenv("DB_PASSWORD")
database_host = os.getenv("DB_HOST")
database_port = os.getenv("DB_PORT")
database_name = os.getenv("DB_NAME")

database_url = (
    f"postgresql+psycopg://{database_username}:{database_password}"
    f"@{database_host}:{database_port}/{database_name}"
)

engine = create_engine(database_url)

SessionLocal = sessionmaker(
    bind=engine,
    autoflush=False,
    autocommit=False
)


class Base(DeclarativeBase):
    pass
