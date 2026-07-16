import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { api } from '../api.js'

const empty = { orderId: '', billDate: '', totalAmount: '', tax: '', grandTotal: '' }

export default function BillForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const [form, setForm] = useState(empty)
  const [orders, setOrders] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/orders').then(setOrders).catch(() => {})
    if (isEdit) {
      api.get(`/api/bills/${id}`).then((b) => setForm({
        orderId: b.order?.orderId ?? '',
        billDate: b.billDate || '',
        totalAmount: b.totalAmount ?? '',
        tax: b.tax ?? '',
        grandTotal: b.grandTotal ?? ''
      })).catch((e) => setError(e.message))
    }
  }, [id])

  function update(field) {
    return (e) => {
      const next = { ...form, [field]: e.target.value }
      if (field === 'totalAmount' || field === 'tax') {
        const total = parseFloat(next.totalAmount) || 0
        const tax = parseFloat(next.tax) || 0
        next.grandTotal = (total + tax).toFixed(2)
      }
      setForm(next)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const payload = {
      order: { orderId: Number(form.orderId) },
      billDate: form.billDate,
      totalAmount: form.totalAmount,
      tax: form.tax,
      grandTotal: form.grandTotal
    }
    try {
      if (isEdit) {
        await api.put(`/api/bills/${id}`, payload)
      } else {
        await api.post('/api/bills', payload)
      }
      navigate('/bills')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-header bg-danger text-white">
          <h3 className="mb-0">{isEdit ? 'Edit Bill' : 'Add Bill'}</h3>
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
              <label className="form-label">Bill Date</label>
              <input type="date" className="form-control" required value={form.billDate} onChange={update('billDate')} />
            </div>

            <div className="mb-3">
              <label className="form-label">Total Amount</label>
              <input type="number" min="0" step="0.01" className="form-control" required value={form.totalAmount} onChange={update('totalAmount')} />
            </div>

            <div className="mb-3">
              <label className="form-label">Tax</label>
              <input type="number" min="0" step="0.01" className="form-control" required value={form.tax} onChange={update('tax')} />
            </div>

            <div className="mb-3">
              <label className="form-label">Grand Total</label>
              <input className="form-control" readOnly value={form.grandTotal} />
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <button type="submit" className="btn btn-success">Save</button>{' '}
            <Link to="/bills" className="btn btn-secondary">Cancel</Link>
          </form>
        </div>
      </div>
    </div>
  )
}
