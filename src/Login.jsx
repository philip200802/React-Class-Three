import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()
        navigate('/home')
    }

    return (
        <main className="signup-page">
            <form className="form" onSubmit={handleSubmit} noValidate>
                <p className="title">Login</p>
                <p className="message">Enter your details to continue.</p>

                <label>
                    <input
                        className="input"
                        type="email"
                        placeholder=" "
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                    />
                    <span>Email</span>
                </label>

                <label>
                    <input
                        className="input"
                        type="password"
                        placeholder=" "
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                    />
                    <span>Password</span>
                </label>

                <button className="submit" type="submit">
                    Login
                </button>
            </form>
        </main>
    )
}

export default Login