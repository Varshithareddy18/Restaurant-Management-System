import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { api } from '../api.js'

const empty = { customerId: '', employeeId: '', tableId: '', status: 'Pending' }
const statuses = ['Pending', 'Preparing', 'Served', 'Completed', 'Cancelled']

export default function OrderForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const [form, setForm] = useState(empty)
  const [customers, setCustomers] = useState([])
  const [employees, setEmployees] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/customers').then(setCustomers).catch(() => {})
    api.get('/api/employees').then(setEmployees).catch(() => {})
    if (isEdit) {
      api.get(`/api/orders/${id}`).then(setForm).catch((e) => setError(e.message))
    }
  }, [id])

  function update(field) {
    return (e) => setForm({ ...form, [field]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const payload = {
      ...form,
      customerId: form.customerId ? Number(form.customerId) : null,
      employeeId: form.employeeId ? Number(form.employeeId) : null,
      tableId: form.tableId ? Number(form.tableId) : null
    }
    try {
      if (isEdit) {
        await api.put(`/api/orders/${id}`, payload)
      } else {
        await api.post('/api/orders', payload)
      }
      navigate('/orders')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-header bg-danger text-white">
          <h3>Create Order</h3>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Customer</label>
              <select className="form-select" value={form.customerId ?? ''} onChange={update('customerId')}>
                <option value="">Select Customer</option>
                {customers.map((c) => (
                  <option key={c.customerId} value={c.customerId}>{c.firstName} {c.lastName}</option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Employee</label>
              <select className="form-select" value={form.employeeId ?? ''} onChange={update('employeeId')}>
                <option value="">Select Employee</option>
                {employees.map((e) => (
                  <option key={e.employeeId} value={e.employeeId}>{e.firstName} {e.lastName}</option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Table ID</label>
              <select className="form-select" value={form.tableId ?? ''} onChange={update('tableId')}>
                <option value="">Select</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Status</label>
              <select className="form-select" value={form.status || 'Pending'} onChange={update('status')}>
                {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <button type="submit" className="btn btn-success">Save Order</button>{' '}
            <Link to="/orders" className="btn btn-secondary">Cancel</Link>
          </form>
        </div>
      </div>
    </div>
  )
}
