import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import { api } from '../api.js'

export default function Payments() {
  const [payments, setPayments] = useState([])
  const [message, setMessage] = useState(null)

  function load() {
    api.get('/api/payments').then(setPayments).catch((e) => setMessage({ type: 'danger', text: e.message }))
  }

  useEffect(() => { load() }, [])

  async function handleDelete(id) {
    if (!window.confirm('Delete this payment?')) return
    try {
      const res = await api.del(`/api/payments/${id}`)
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
            <h2>Payment Management</h2>
            <div className="d-flex gap-2">
              <Link to="/" className="btn btn-light">🏠 Dashboard</Link>
              <a href="/logout" className="btn btn-light">Logout</a>
            </div>
          </div>
          <div className="card-body">
            {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}

            <div className="text-end mb-3">
              <Link to="/payments/add" className="btn btn-success">+ Add Payment</Link>
            </div>

            <table className="table table-bordered table-hover">
              <thead className="table-dark">
                <tr><th>Payment ID</th><th>Order</th><th>Amount</th><th>Payment Method</th><th>Payment Date</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr key={p.paymentId}>
                    <td>{p.paymentId}</td>
                    <td>{p.order?.orderId}</td>
                    <td>{p.amount}</td>
                    <td>{p.paymentMethod}</td>
                    <td>{p.paymentDate}</td>
                    <td>{p.status}</td>
                    <td>
                      <Link to={`/payments/edit/${p.paymentId}`} className="btn btn-warning btn-sm">Edit</Link>{' '}
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.paymentId)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {payments.length === 0 && (
                  <tr><td colSpan={7} className="text-center text-muted">No payments found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
