import { useState } from 'react'
import './Register.css'

function Register({ onNavigate }) {

    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    async function handleRegister(event) {

        console.log('handleRegister called')

        event.preventDefault()

        const response = await fetch('http://127.0.0.1:8000/users/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            username: username,
            email: email,
            password: password
        })
        })

        console.log('Backend response:', response.status)

        if (response.ok) {
            alert('Account created successfully!')
            onNavigate('login')
        } else {
            const errorData = await response.json()
            alert(errorData.detail)
        }
    }

    return (
    <div className="register-page">
        <h1>Create Account</h1>

        <form onSubmit={handleRegister}>
        <div>
            <label>Username</label>
            <input type="text" value={username} onChange={(event) => setUsername(event.target.value)}/>
        </div>

        <div>
            <label>Email</label>
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)}/>
        </div>

        <div>
            <label>Password</label>
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)}/>
        </div>

        <button type="submit">Register</button>
        </form>

        <p className="login-link">
            Already have an account?{' '}
            <button type="button" onClick={() => onNavigate('login')}>
                Login here
            </button>
        </p>
    </div>
    )
}

export default Register