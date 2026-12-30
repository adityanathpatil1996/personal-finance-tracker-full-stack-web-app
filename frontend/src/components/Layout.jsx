import Navbar from './Navbar'
import Sidebar from './Sidebar'
import './Layout.css'

function Layout({ children, onNavigate, onLogout }) {
    return (
        <div className="layout">
            <Navbar onLogout={onLogout} />

            <div className="layout-content">
                <Sidebar onNavigate={onNavigate} />

                <main>
                    {children}
                </main>
            </div>
        </div>
    )
}

export default Layout