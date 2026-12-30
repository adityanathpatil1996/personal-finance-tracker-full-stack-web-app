import './Sidebar.css'

function Sidebar({ onNavigate }) {
  return (
    <aside className="sidebar">
      <nav>
        <ul>
          <li>
            <button onClick={() => onNavigate('dashboard')}>
              Dashboard
            </button>
          </li>

          <li>
            <button onClick={() => onNavigate('expenses')}>
              Expenses
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar