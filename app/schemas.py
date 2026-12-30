from pydantic import BaseModel


class Expense(BaseModel):
    title: str
    amount: float
    category: str | None = None


class ExpenseResponse(BaseModel):
    id: int
    title: str
    amount: float
    category: str | None = None


class UserCreate(BaseModel):
    username: str
    email: str
    password: str


class UserResponse(BaseModel):
    id: int
    username: str
    email: str


class UserLogin(BaseModel):
    email: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str
