
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import select, func

from app.database.dependencies import get_database
from app.models import Expense as ExpenseModel
from app.models import User as UserModel
from app.schemas import Expense, ExpenseResponse
from app.auth import get_current_user


router = APIRouter()


@router.get("/expenses/{expense_id}")
def get_expense(
    expense_id: int,
    database_session: Session = Depends(get_database),
    current_user: UserModel = Depends(get_current_user)
):
    statement = select(ExpenseModel).where(
        ExpenseModel.id == expense_id,
        ExpenseModel.user_id == current_user.id
    )

    expense = database_session.scalar(statement)

    if expense is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Expense not found"
        )

    return expense


@router.get("/expenses")
def get_expenses(
    category: str | None = None,
    database_session: Session = Depends(get_database),
    current_user: UserModel = Depends(get_current_user)
):
    statement = select(ExpenseModel).where(
        ExpenseModel.user_id == current_user.id
    )

    if category is not None:
        statement = statement.where(
            ExpenseModel.category == category
        )

    expenses = database_session.scalars(statement).all()

    return expenses


@router.post(
    "/expenses",
    response_model=ExpenseResponse,
    status_code=status.HTTP_201_CREATED
)
def create_expense(
    expense: Expense,
    database_session: Session = Depends(get_database),
    current_user: UserModel = Depends(get_current_user)
):
    new_expense = ExpenseModel(
        title=expense.title,
        amount=expense.amount,
        category=expense.category,
        user_id=current_user.id
    )

    database_session.add(new_expense)
    database_session.commit()
    database_session.refresh(new_expense)

    return new_expense


@router.put("/expenses/{expense_id}")
def update_expense(
    expense_id: int,
    expense: Expense,
    database_session: Session = Depends(get_database),
    current_user: UserModel = Depends(get_current_user)
):
    statement = select(ExpenseModel).where(
        ExpenseModel.id == expense_id,
        ExpenseModel.user_id == current_user.id
    )

    existing_expense = database_session.scalar(statement)

    if existing_expense is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Expense not found"
        )

    existing_expense.title = expense.title
    existing_expense.amount = expense.amount
    existing_expense.category = expense.category

    database_session.commit()
    database_session.refresh(existing_expense)

    return existing_expense


@router.delete(
    "/expenses/{expense_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def delete_expense(
    expense_id: int,
    database_session: Session = Depends(get_database),
    current_user: UserModel = Depends(get_current_user)
):
    statement = select(ExpenseModel).where(
        ExpenseModel.id == expense_id,
        ExpenseModel.user_id == current_user.id
    )

    expense = database_session.scalar(statement)

    if expense is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Expense not found"
        )

    database_session.delete(expense)
    database_session.commit()

    return None


@router.get("/expenses/dashboard/summary")
def get_dashboard_summary(
    database_session: Session = Depends(get_database),
    current_user: UserModel = Depends(get_current_user)
):
    total_expenses_statement = select(
        func.count(ExpenseModel.id),
        func.coalesce(func.sum(ExpenseModel.amount), 0)
    ).where(
        ExpenseModel.user_id == current_user.id
    )

    total_expenses, total_amount = database_session.execute(
        total_expenses_statement
    ).one()

    category_statement = select(
        ExpenseModel.category,
        func.sum(ExpenseModel.amount)
    ).where(
        ExpenseModel.user_id == current_user.id
    ).group_by(
        ExpenseModel.category
    )

    category_results = database_session.execute(category_statement).all()

    category_totals = {}

    for category, amount in category_results:
        category_name = category if category is not None else "Uncategorized"
        category_totals[category_name] = float(amount)

    return {
        "total_expenses": total_expenses,
        "total_amount": float(total_amount),
        "category_totals": category_totals
    }
