from app.database.connection import SessionLocal


def get_database():
    database_session = SessionLocal()

    try:
        yield database_session
    finally:
        database_session.close()
