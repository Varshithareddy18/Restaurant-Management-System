import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { api } from '../api.js'

const empty = { firstName: '', lastName: '', phone: '', email: '', address: '' }

export default function CustomerForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isEdit) {
      api.get(`/api/customers/${id}`).then(setForm).catch((e) => setError(e.message))
    }
  }, [id])

  function update(field) {
    return (e) => setForm({ ...form, [field]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      if (isEdit) {
        await api.put(`/api/customers/${id}`, form)
      } else {
        await api.post('/api/customers', form)
      }
      navigate('/customers')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-7">
          <div className="card shadow">
            <div className="card-header bg-success text-white">
              <h3>Add / Edit Customer</h3>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label>First Name</label>
                  <input className="form-control" required value={form.firstName || ''} onChange={update('firstName')} />
                </div>
                <div className="mb-3">
                  <label>Last Name</label>
                  <input className="form-control" required value={form.lastName || ''} onChange={update('lastName')} />
                </div>
                <div className="mb-3">
                  <label>Phone</label>
                  <input className="form-control" required value={form.phone || ''} onChange={update('phone')} />
                </div>
                <div className="mb-3">
                  <label>Email</label>
                  <input type="email" className="form-control" required value={form.email || ''} onChange={update('email')} />
                </div>
                <div className="mb-3">
                  <label>Address</label>
                  <textarea className="form-control" rows={3} value={form.address || ''} onChange={update('address')} />
                </div>

                {error && <div className="alert alert-danger">{error}</div>}

                <button className="btn btn-success">Save Customer</button>{' '}
                <Link to="/customers" className="btn btn-secondary">Cancel</Link>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
