import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import BgVideo from '../components/BgVideo.jsx'
import { api } from '../api.js'

export default function Customers() {
  const [customers, setCustomers] = useState([])
  const [keyword, setKeyword] = useState('')
  const [message, setMessage] = useState(null) // { type: 'success'|'danger', text }

  function load(kw) {
    const query = kw ? `?keyword=${encodeURIComponent(kw)}` : ''
    api.get(`/api/customers${query}`).then(setCustomers).catch((e) => setMessage({ type: 'danger', text: e.message }))
  }

  useEffect(() => { load('') }, [])

  function handleSearch(e) {
    e.preventDefault()
    load(keyword)
  }

  function handleReset() {
    setKeyword('')
    load('')
  }

  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this customer?')) return
    try {
      const res = await api.del(`/api/customers/${id}`)
      setMessage({ type: 'success', text: res.message })
      load(keyword)
    } catch (e) {
      setMessage({ type: 'danger', text: e.message })
    }
  }

  return (
    <>
      <BgVideo src="/videos/customer.mp4" />
      <Navbar showDashboard />

      <div className="container mt-5">
        <div className="card shadow">
          <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
            <h2>Customer Management</h2>
            <div className="d-flex gap-2">
              <Link to="/" className="btn btn-light">🏠 Dashboard</Link>
              <a href="/logout" className="btn btn-danger">Logout</a>
            </div>
          </div>

          <div className="card-body">
            {message && (
              <div className={`alert alert-${message.type}`}>{message.text}</div>
            )}

            <div className="row mb-3">
              <div className="col-md-8">
                <form onSubmit={handleSearch}>
                  <div className="input-group">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search customer by first or last name"
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                    />
                    <button className="btn btn-primary" type="submit">🔍 Search</button>
                    <button type="button" className="btn btn-secondary" onClick={handleReset}>Reset</button>
                  </div>
                </form>
              </div>
              <div className="col-md-4 text-end">
                <Link to="/customers/add" className="btn btn-success">+ Add Customer</Link>
              </div>
            </div>

            <table className="table table-bordered table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Address</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c, i) => (
                  <tr key={c.customerId}>
                    <td>{i + 1}</td>
                    <td>{c.firstName}</td>
                    <td>{c.lastName}</td>
                    <td>{c.phone}</td>
                    <td>{c.email}</td>
                    <td>{c.address}</td>
                    <td>
                      <Link to={`/customers/edit/${c.customerId}`} className="btn btn-warning btn-sm">Edit</Link>{' '}
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.customerId)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {customers.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center text-muted">No customers found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
