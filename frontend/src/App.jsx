import { useState } from 'react'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Expenses from './pages/Expenses'
import Login from './pages/Login'
import Register from './pages/Register'

function App() {
    const [currentAuthPage, setCurrentAuthPage] = useState('login')
    const [accessToken, setAccessToken] = useState(null)
    const [selectedPage, setSelectedPage] = useState('dashboard')

    const isAuthenticated = accessToken !== null

    function handleLogout() {
        setAccessToken(null)
        setCurrentAuthPage('login')
    }

    const currentPage = selectedPage === 'dashboard'
        ? <Dashboard accessToken={accessToken} />
        : <Expenses accessToken={accessToken} />

    if (!isAuthenticated) {
        return currentAuthPage === 'login'
            ? <Login
                onNavigate={setCurrentAuthPage}
                onLogin={setAccessToken}
            />
            : <Register onNavigate={setCurrentAuthPage} />
    }

    return (
        <Layout
            onNavigate={setSelectedPage}
            onLogout={handleLogout}
        >
            {currentPage}
        </Layout>
    )
}

export default App