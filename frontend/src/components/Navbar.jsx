import './Navbar.css'

function Navbar({ onLogout }) {
    return (
        <nav>
            <h2>Personal Finance Tracker</h2>

            <div>
                <span>Welcome, User</span>
                <button onClick={onLogout}>Logout</button>
            </div>
        </nav>
    )
}

export default Navbar