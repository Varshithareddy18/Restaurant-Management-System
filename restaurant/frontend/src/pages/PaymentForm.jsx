import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { api } from '../api.js'

const empty = { orderId: '', amount: '', paymentMethod: '', status: '', paymentDate: '' }
const methods = ['Cash', 'Card', 'UPI', 'Net Banking']
const statuses = ['Paid', 'Pending', 'Failed']

export default function PaymentForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const [form, setForm] = useState(empty)
  const [orders, setOrders] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/orders').then(setOrders).catch(() => {})
    if (isEdit) {
      api.get(`/api/payments/${id}`).then((p) => setForm({
        orderId: p.order?.orderId ?? '',
        amount: p.amount ?? '',
        paymentMethod: p.paymentMethod || '',
        status: p.status || '',
        paymentDate: p.paymentDate || ''
      })).catch((e) => setError(e.message))
    }
  }, [id])

  function update(field) {
    return (e) => setForm({ ...form, [field]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const payload = {
      order: { orderId: Number(form.orderId) },
      amount: form.amount,
      paymentMethod: form.paymentMethod,
      status: form.status,
      paymentDate: form.paymentDate
    }
    try {
      if (isEdit) {
        await api.put(`/api/payments/${id}`, payload)
      } else {
        await api.post('/api/payments', payload)
      }
      navigate('/payments')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-header bg-danger text-white">
          <h3 className="mb-0">{isEdit ? 'Edit Payment' : 'Add Payment'}</h3>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Order</label>
              <select className="form-select" required value={form.orderId} onChange={update('orderId')}>
                <option value="">Select Order</option>
                {orders.map((o) => (
                  <option key={o.orderId} value={o.orderId}>Order #{o.orderId} - Table {o.tableId}</option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Amount</label>
              <input type="number" min="0" step="0.01" className="form-control" required value={form.amount} onChange={update('amount')} />
            </div>

            <div className="mb-3">
              <label className="form-label">Payment Method</label>
              <select className="form-select" required value={form.paymentMethod} onChange={update('paymentMethod')}>
                <option value="">Select Method</option>
                {methods.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Payment Status</label>
              <select className="form-select" required value={form.status} onChange={update('status')}>
                <option value="">Select Status</option>
                {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Payment Date</label>
              <input type="date" className="form-control" required value={form.paymentDate} onChange={update('paymentDate')} />
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <button type="submit" className="btn btn-success">Save</button>{' '}
            <Link to="/payments" className="btn btn-secondary">Cancel</Link>
          </form>
        </div>
      </div>
    </div>
  )
}
