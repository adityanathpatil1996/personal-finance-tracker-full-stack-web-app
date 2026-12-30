# Personal Finance Tracker

A full-stack personal finance tracking application built with **React, FastAPI and PostgreSQL**. Users can register, log in, manage their expenses and view a dashboard summarising their spending.

## Features

### User Authentication
- User registration with username, email and password.
- User login using email and password.
- JWT-based authentication.
- Password hashing using Argon2.
- Logout functionality.
- Protected endpoints requiring authentication.

### Expense Management
- Create new expenses.
- View all personal expenses.
- View individual expenses.
- Update existing expenses.
- Delete expenses.
- Organise expenses by category.
- Users can only access and manage their own expenses.

### Dashboard
- View total number of expenses.
- View total amount spent.
- View spending grouped by category.

## Technology Stack

### Backend
- Python
- FastAPI
- SQLAlchemy
- PostgreSQL
- Psycopg
- PyJWT
- Pwdlib with Argon2
- Python-dotenv
- Uvicorn

### Frontend
- React
- JavaScript
- Vite
- HTML
- CSS

### Database
- PostgreSQL

## Project Structure

```text
personal-finance-tracker/
│
├── app/
│   ├── database/
│   ├── routers/
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   └── auth.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── package-lock.json
│
├── .env.example
├── .gitignore
├── requirements.txt
└── README.md
```

## Prerequisites

Make sure you have the following installed:

- Python 3
- Node.js and npm
- PostgreSQL
- Git

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/adityanathpatil1996/personal-finance-tracker-full-stack-web-app.git
cd personal-finance-tracker
```

### 2. Set Up the Backend

Create a Python virtual environment:

```bash
python -m venv .venv
```

Activate the environment on Linux:

```bash
source .venv/bin/activate
```

Install the Python dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a template.

```env
DB_USERNAME=finance_user
DB_PASSWORD=your_database_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=personal_finance_tracker

SECRET_KEY=your_secret_key
```

Update the values to match your PostgreSQL configuration.

**Important:** Never commit your actual `.env` file or expose your database credentials and secret key.

### 4. Set Up PostgreSQL

Create a PostgreSQL database named:

```sql
CREATE DATABASE personal_finance_tracker;
```

Make sure the database user specified in your `.env` file has the necessary permissions to access and modify the database.

### 5. Start the Backend

From the project root, with the virtual environment activated:

```bash
uvicorn app.main:app --reload
```

The backend will run at:

```text
http://127.0.0.1:8000
```

FastAPI interactive API documentation:

```text
http://127.0.0.1:8000/docs
```

### 6. Set Up the Frontend

Open a separate terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install the frontend dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

## API Endpoints

All expense endpoints require a valid JWT access token.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users/register` | Register a new user |
| POST | `/users/login` | Authenticate a user and receive a JWT |

### Expenses

| Method | Endpoint | Description |
|---|---|---|
| GET | `/expenses` | Retrieve all user expenses |
| GET | `/expenses/{expense_id}` | Retrieve an individual expense |
| POST | `/expenses` | Create a new expense |
| PUT | `/expenses/{expense_id}` | Update an existing expense |
| DELETE | `/expenses/{expense_id}` | Delete an expense |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | `/expenses/dashboard/summary` | Retrieve expense summary and category totals |

## Authentication Flow

1. A new user registers with a username, email and password.
2. The backend hashes the password before storing it.
3. The user logs in using their email and password.
4. The backend verifies the credentials and generates a JWT access token.
5. The frontend stores the access token in React state.
6. Protected API requests include the token in the Authorization header using the Bearer scheme.
7. The backend verifies the token and identifies the authenticated user.
8. Users can access only their own expense records.
9. Logging out clears the access token from frontend state.

## Security Considerations

- Passwords are hashed using Argon2.
- Authentication is implemented using JWT.
- Protected endpoints verify the authenticated user.
- Expense queries are restricted by user ownership.
- Sensitive configuration values are stored in environment variables.
- Environment files and installed dependencies are excluded from Git using `.gitignore`.

## License

This project is available for educational and portfolio purposes. Check the licences of its third-party dependencies when redistributing or deploying the application.