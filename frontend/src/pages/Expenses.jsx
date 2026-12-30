import { useEffect, useState } from 'react'
import './Expenses.css'

function Expenses({ accessToken }) {

    const [expenses, setExpenses] = useState([])
    const [title, setTitle] = useState('')
    const [amount, setAmount] = useState('')
    const [category, setCategory] = useState('Food')
    const [editingExpenseId, setEditingExpenseId] = useState(null)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(true)

    async function fetchExpenses() {
        try {
            const response = await fetch('http://127.0.0.1:8000/expenses', {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            })

            if (!response.ok) {
                throw new Error('Failed to fetch expenses')
            }

            const data = await response.json()
            setExpenses(data)

        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchExpenses()
    }, [accessToken])

    async function handleSubmit(event) {
        event.preventDefault()
        setError('')

        const expenseData = {
            title: title,
            amount: Number(amount),
            category: category
        }

        const url = editingExpenseId
            ? `http://127.0.0.1:8000/expenses/${editingExpenseId}`
            : 'http://127.0.0.1:8000/expenses'

        const method = editingExpenseId ? 'PUT' : 'POST'

        try {
            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${accessToken}`
                },
                body: JSON.stringify(expenseData)
            })

            if (!response.ok) {
                throw new Error('Failed to save expense')
            }

            setTitle('')
            setAmount('')
            setCategory('Food')
            setEditingExpenseId(null)

            await fetchExpenses()

        } catch (error) {
            setError(error.message)
        }
    }

    function handleEdit(expense) {
        setEditingExpenseId(expense.id)
        setTitle(expense.title)
        setAmount(String(expense.amount))
        setCategory(expense.category)
    }

    async function handleDelete(expenseId) {
        const confirmed = window.confirm('Are you sure you want to delete this expense?')

        if (!confirmed) {
            return
        }

        setError('')

        try {
            const response = await fetch(`http://127.0.0.1:8000/expenses/${expenseId}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            })

            if (!response.ok) {
                throw new Error('Failed to delete expense')
            }

            await fetchExpenses()

        } catch (error) {
            setError(error.message)
        }
    }

    function handleCancelEdit() {
        setEditingExpenseId(null)
        setTitle('')
        setAmount('')
        setCategory('Food')
    }

    return (
        <div className="page expenses-page">

            <h1>Expenses</h1>

            <div className="expense-form-card">

                <h2>{editingExpenseId ? 'Edit Expense' : 'Add New Expense'}</h2>

                <form onSubmit={handleSubmit}>

                    <div className="expense-form-group">
                        <label>Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                            placeholder="Enter expense title"
                            required
                        />
                    </div>

                    <div className="expense-form-group">
                        <label>Amount</label>
                        <input
                            type="number"
                            value={amount}
                            onChange={(event) => setAmount(event.target.value)}
                            placeholder="Enter amount"
                            min="0.01"
                            step="0.01"
                            required
                        />
                    </div>

                    <div className="expense-form-group">
                        <label>Category</label>
                        <select
                            value={category}
                            onChange={(event) => setCategory(event.target.value)}
                        >
                            <option value="Food">Food</option>
                            <option value="Transport">Transport</option>
                            <option value="Shopping">Shopping</option>
                            <option value="Entertainment">Entertainment</option>
                            <option value="Bills">Bills</option>
                        </select>
                    </div>

                    <div className="expense-form-buttons">

                        <button type="submit" className="save-expense-button">
                            {editingExpenseId ? 'Update Expense' : 'Add Expense'}
                        </button>

                        {editingExpenseId && (
                            <button
                                type="button"
                                className="cancel-expense-button"
                                onClick={handleCancelEdit}
                            >
                                Cancel
                            </button>
                        )}

                    </div>

                </form>

            </div>

            {error && <p className="expense-error">{error}</p>}

            <div className="expense-list-card">

                <h2>All Expenses</h2>

                {loading ? (
                    <p>Loading expenses...</p>
                ) : expenses.length === 0 ? (
                    <p>No expenses found.</p>
                ) : (

                    <div className="expense-table-container">

                        <table className="expense-table">

                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Amount</th>
                                    <th>Category</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {expenses.map((expense) => (

                                    <tr key={expense.id}>

                                        <td>{expense.title}</td>
                                        <td>{expense.amount}</td>
                                        <td>{expense.category}</td>

                                        <td className="expense-actions">

                                            <button
                                                className="edit-expense-button"
                                                onClick={() => handleEdit(expense)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="delete-expense-button"
                                                onClick={() => handleDelete(expense.id)}
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>
    )
}

export default Expenses