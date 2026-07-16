import React from 'react'
import { Link } from 'react-router-dom'

// Logout mirrors the original app's plain <a href="/logout"> link so it
// goes through Spring Security's existing /logout handling untouched.
export default function Navbar({ title = '🍽 Restaurant Management System', showDashboard = false }) {
  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container">
        <Link className="navbar-brand" to="/">{title}</Link>
        <div className="d-flex gap-2">

          <a href="/logout" className="btn btn-danger">Logout</a>
        </div>
      </div>
    </nav>
  )
}
