import { useState } from 'react'
import './Login.css'

function Login({ onNavigate, onLogin }) {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    async function handleLogin(event) {
        event.preventDefault()

        const response = await fetch('http://127.0.0.1:8000/users/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        })

        if (response.ok) {
            const data = await response.json()
            onLogin(data.access_token)
        } else {
            const errorData = await response.json()
            console.log('Login error:', errorData)
        }

    }

    return (
    <div className="login-page">
        <h1>Login</h1>

        <form onSubmit={handleLogin}>
        <div>
            <label>Email</label>
            <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
            />
        </div>

        <div>
            <label>Password</label>
            <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
            />
        </div>

        <button type="submit">Login</button>
        </form>

        <p className="register-link">
            Not a user? 
            <button type="button" onClick={() => onNavigate('register')}>
                Register here
            </button>
        </p>
    </div>
    )
}

export default Login