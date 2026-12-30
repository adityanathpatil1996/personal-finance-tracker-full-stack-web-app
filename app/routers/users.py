from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import select

from app.database.dependencies import get_database
from app.models import User as UserModel
from app.schemas import UserCreate, UserResponse, UserLogin, TokenResponse
from app.auth import hash_password, verify_password, create_access_token


router = APIRouter(prefix="/users", tags=["users"])


@router.post("/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def register_user(user: UserCreate, database_session: Session = Depends(get_database)):
    statement = select(UserModel).where(
        (UserModel.username == user.username) | (UserModel.email == user.email)
    )

    existing_user = database_session.scalar(statement)

    if existing_user is not None:
        raise HTTPException(
            status_code=409, detail="Username or email already registered")

    hashed_password = hash_password(user.password)

    new_user = UserModel(
        username=user.username,
        email=user.email,
        hashed_password=hashed_password
    )

    database_session.add(new_user)
    database_session.commit()
    database_session.refresh(new_user)

    return new_user


@router.post("/login", response_model=TokenResponse)
def login_user(user: UserLogin, database_session: Session = Depends(get_database)):
    statement = select(UserModel).where(UserModel.email == user.email)

    database_user = database_session.scalar(statement)

    if database_user is None:
        raise HTTPException(
            status_code=401, detail="Invalid email or password")

    if not verify_password(user.password, database_user.hashed_password):
        raise HTTPException(
            status_code=401, detail="Invalid email or password")

    access_token = create_access_token({"sub": str(database_user.id)})

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }
