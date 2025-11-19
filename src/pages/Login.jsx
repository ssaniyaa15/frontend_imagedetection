import { useState } from 'react'
import './Login.css'

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Validate email format if input looks like an email
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  // Validate username (alphanumeric, underscore, dot, hyphen) or email
  const isValidUsernameOrEmail = (input) => {
    // If it contains @, validate as email
    if (input.includes('@')) {
      return isValidEmail(input)
    }
    // Otherwise, validate as username (alphanumeric, underscore, dot, hyphen, 3+ chars)
    const usernameRegex = /^[a-zA-Z0-9._-]{3,}$/
    return usernameRegex.test(input)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    // Trim whitespace
    const trimmedUsername = username.trim()
    const trimmedPassword = password.trim()
    
    if (!trimmedUsername || !trimmedPassword) {
      setError('Please enter both username/email and password')
      return
    }

    // Validate username/email format
    if (!isValidUsernameOrEmail(trimmedUsername)) {
      setError('Please enter a valid username or email address')
      return
    }

    // Validate password (minimum length)
    if (trimmedPassword.length < 3) {
      setError('Password must be at least 3 characters long')
      return
    }

    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      // For demo purposes, accept any valid credentials
      // In production, this would call your authentication API
      setIsLoading(false)
      onLogin()
    }, 1000)
  }

  return (
    <div className="login-container">
      <div className="login-background-effects">
        <div className="floating-orb orb-1"></div>
        <div className="floating-orb orb-2"></div>
        <div className="floating-orb orb-3"></div>
      </div>
      
      <div className="login-card">
        <div className="login-header">
          <div className="logo-container">
            <div className="logo-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h1 className="login-title">AI Vision</h1>
            <p className="login-subtitle">Object Detection System</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Email/Username</label>
            <div className="input-wrapper">
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username/email"
                className="login-input"
                autoComplete="username"
              />
              <div className="input-glow"></div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="login-input"
                autoComplete="current-password"
              />
              <div className="input-glow"></div>
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button 
            type="submit" 
            className={`login-button ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                Authenticating...
              </>
            ) : (
              <>
                <span>Access System</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </>
            )}
          </button>
        </form>

        <div className="login-footer">
          <p>Advanced AI-Powered Detection</p>
        </div>
      </div>
    </div>
  )
}

export default Login

