import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import { api } from '../api.js'

export default function Employees() {
  const [employees, setEmployees] = useState([])
  const [keyword, setKeyword] = useState('')
  const [message, setMessage] = useState(null)

  function load(kw) {
    const query = kw ? `?keyword=${encodeURIComponent(kw)}` : ''
    api.get(`/api/employees${query}`).then(setEmployees).catch((e) => setMessage({ type: 'danger', text: e.message }))
  }

  useEffect(() => { load('') }, [])

  function handleSearch(e) {
    e.preventDefault()
    load(keyword)
  }

  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this employee?')) return
    try {
      const res = await api.del(`/api/employees/${id}`)
      setMessage({ type: 'success', text: res.message })
      load(keyword)
    } catch (e) {
      setMessage({ type: 'danger', text: e.message })
    }
  }

  return (
    <>
      <Navbar showDashboard />
      <div className="container mt-5">
        <div className="card shadow">
          <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
            <h2>Employee Management</h2>
            <div className="d-flex gap-2">
              <Link to="/" className="btn btn-light">🏠 Dashboard</Link>
              <a href="/logout" className="btn btn-danger">Logout</a>
            </div>
          </div>
          <div className="card-body">
            {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}

            <div className="row mb-3">
              <div className="col-md-8">
                <form onSubmit={handleSearch}>
                  <div className="input-group">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search employee by first or last name"
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                    />
                    <button className="btn btn-primary" type="submit">🔍 Search</button>
                    <button type="button" className="btn btn-secondary" onClick={() => { setKeyword(''); load('') }}>Reset</button>
                  </div>
                </form>
              </div>
              <div className="col-md-4 text-end">
                <Link to="/employees/add" className="btn btn-success">+ Add Employee</Link>
              </div>
            </div>

            <table className="table table-bordered table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Salary</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((e, i) => (
                  <tr key={e.employeeId}>
                    <td>{i + 1}</td>
                    <td>{e.firstName} {e.lastName}</td>
                    <td>{e.phone}</td>
                    <td>{e.email}</td>
                    <td>{e.position}</td>
                    <td>{e.salary}</td>
                    <td>
                      <Link to={`/employees/edit/${e.employeeId}`} className="btn btn-warning btn-sm">Edit</Link>{' '}
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(e.employeeId)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {employees.length === 0 && (
                  <tr><td colSpan={7} className="text-center text-muted">No employees found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
