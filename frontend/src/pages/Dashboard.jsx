import { useEffect, useState } from 'react'
import './Pages.css'

function Dashboard({ accessToken }) {

    const [dashboardData, setDashboardData] = useState(null)

    useEffect(() => {
        async function fetchDashboardData() {
            const response = await fetch('http://127.0.0.1:8000/expenses/dashboard/summary', {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            })

            if (response.ok) {
                const data = await response.json()
                setDashboardData(data)
            }
        }

        fetchDashboardData()
    }, [accessToken])

    return (
        <div className="page">
            <h1>Dashboard</h1>

            {dashboardData && (
                <>
                    <div className="dashboard-summary">
                        <div className="summary-card">
                            <h2>Total Amount</h2>
                            <p>{dashboardData.total_amount}</p>
                        </div>

                        <div className="summary-card">
                            <h2>Total Expenses</h2>
                            <p>{dashboardData.total_expenses}</p>
                        </div>
                    </div>

                    <div className="category-summary">
                        <h2>Expenses by Category</h2>

                        {Object.entries(dashboardData.category_totals).map(([category, amount]) => (
                            <div className="category-item" key={category}>
                                <span>{category}</span>
                                <span>{amount}</span>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}

export default Dashboard
