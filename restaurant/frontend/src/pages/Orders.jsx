import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import { api } from '../api.js'

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [customers, setCustomers] = useState([])
  const [employees, setEmployees] = useState([])
  const [message, setMessage] = useState(null)

  function load() {
    api.get('/api/orders').then(setOrders).catch((e) => setMessage({ type: 'danger', text: e.message }))
  }

  useEffect(() => {
    load()
    api.get('/api/customers').then(setCustomers).catch(() => {})
    api.get('/api/employees').then(setEmployees).catch(() => {})
  }, [])

  const customerName = (id) => {
    const c = customers.find((x) => x.customerId === id)
    return c ? `${c.firstName} ${c.lastName}` : id
  }
  const employeeName = (id) => {
    const e = employees.find((x) => x.employeeId === id)
    return e ? `${e.firstName} ${e.lastName}` : id
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this order?')) return
    try {
      const res = await api.del(`/api/orders/${id}`)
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
            <h2>Order Management</h2>
            <div className="d-flex gap-2">
              <Link to="/" className="btn btn-light">🏠 Dashboard</Link>
              <a href="/logout" className="btn btn-light">Logout</a>
            </div>
          </div>
          <div className="card-body">
            {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}

            <div className="text-end mb-3">
              <Link to="/orders/add" className="btn btn-success">+ Add Order</Link>
            </div>

            <table className="table table-bordered table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Employee</th>
                  <th>Table</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o, i) => (
                  <tr key={o.orderId}>
                    <td>{i + 1}</td>
                    <td>{customerName(o.customerId)}</td>
                    <td>{employeeName(o.employeeId)}</td>
                    <td>{o.tableId}</td>
                    <td>{o.status}</td>
                    <td>{o.orderDate}</td>
                    <td>
                      <Link to={`/orders/edit/${o.orderId}`} className="btn btn-warning btn-sm">Edit</Link>{' '}
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(o.orderId)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr><td colSpan={7} className="text-center text-muted">No orders found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
