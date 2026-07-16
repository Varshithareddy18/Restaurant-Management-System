import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Login() {
  const location = useLocation()
  const params = new URLSearchParams(location.search)
  const hasError = params.has('error')
  const hasLogout = params.has('logout')

  return (
    <div className="auth-page">
      <div className="card shadow auth-card">
        <h2 className="text-center mb-4">🍽 Restaurant Login</h2>

        {/* Plain form POST to /login - handled entirely by the existing,
            untouched Spring Security formLogin configuration. */}
        <form action="/login" method="post">
          <div className="mb-3">
            <label>Username</label>
            <input type="text" name="username" className="form-control" required />
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input type="password" name="password" className="form-control" required />
          </div>

          {hasError && (
            <div className="alert alert-danger">Invalid Username or Password</div>
          )}

          {hasLogout && (
            <div className="alert alert-success">Logged out successfully</div>
          )}

          <button className="btn btn-primary w-100">Login</button>
        </form>

        <hr />

        <div className="text-center">
          Don't have an account? <Link to="/register">Register</Link>
        </div>
      </div>
    </div>
  )
}
