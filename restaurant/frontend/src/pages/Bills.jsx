import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import { api } from '../api.js'

export default function Bills() {
  const [bills, setBills] = useState([])
  const [message, setMessage] = useState(null)

  function load() {
    api.get('/api/bills').then(setBills).catch((e) => setMessage({ type: 'danger', text: e.message }))
  }

  useEffect(() => { load() }, [])

  async function handleDelete(id) {
    if (!window.confirm('Delete this bill?')) return
    try {
      const res = await api.del(`/api/bills/${id}`)
      setMessage({ type: 'success', text: res.message })
      load()
    } catch (e) {
      setMessage({ type: 'danger', text: e.message })
    }
  }

  return (
    <>
      <Navbar showDashboard />
      <div className="container mt-5">
        <div className="card shadow">
          <div className="card-header bg-danger text-white d-flex justify-content-between align-items-center">
            <h2>Bill Management</h2>
            <div className="d-flex gap-2">
              <Link to="/" className="btn btn-light">🏠 Dashboard</Link>
              <a href="/logout" className="btn btn-light">Logout</a>
            </div>
          </div>
          <div className="card-body">
            {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}

            <div className="text-end mb-3">
              <Link to="/bills/add" className="btn btn-success">+ Add Bill</Link>
            </div>

            <table className="table table-bordered table-hover">
              <thead className="table-dark">
                <tr>
                  <th>Bill ID</th><th>Order ID</th><th>Bill Date</th><th>Total Amount</th><th>Tax</th><th>Grand Total</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bills.map((b) => (
                  <tr key={b.billId}>
                    <td>{b.billId}</td>
                    <td>{b.order?.orderId}</td>
                    <td>{b.billDate}</td>
                    <td>{b.totalAmount}</td>
                    <td>{b.tax}</td>
                    <td>{b.grandTotal}</td>
                    <td>
                      <Link to={`/bills/edit/${b.billId}`} className="btn btn-warning btn-sm">Edit</Link>{' '}
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(b.billId)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {bills.length === 0 && (
                  <tr><td colSpan={7} className="text-center text-muted">No bills found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
