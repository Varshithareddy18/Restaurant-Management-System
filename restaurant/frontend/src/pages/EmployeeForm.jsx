import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { api } from '../api.js'

const empty = { firstName: '', lastName: '', position: '', salary: '', phone: '', email: '', hireDate: '' }

export default function EmployeeForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isEdit) {
      api.get(`/api/employees/${id}`).then(setForm).catch((e) => setError(e.message))
    }
  }, [id])

  function update(field) {
    return (e) => setForm({ ...form, [field]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    // Empty strings on optional numeric/date fields don't deserialize to
    // BigDecimal/LocalDate cleanly - send null instead, same as an
    // untouched field would end up in the original form.
    const payload = {
      ...form,
      salary: form.salary === '' ? null : form.salary,
      hireDate: form.hireDate === '' ? null : form.hireDate
    }
    try {
      if (isEdit) {
        await api.put(`/api/employees/${id}`, payload)
      } else {
        await api.post('/api/employees', payload)
      }
      navigate('/employees')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-header bg-success text-white">
          <h3>Add / Edit Employee</h3>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label>First Name</label>
              <input className="form-control" required value={form.firstName || ''} onChange={update('firstName')} />
            </div>
            <div className="mb-3">
              <label>Last Name</label>
              <input className="form-control" value={form.lastName || ''} onChange={update('lastName')} />
            </div>
            <div className="mb-3">
              <label>Position</label>
              <input className="form-control" value={form.position || ''} onChange={update('position')} />
            </div>
            <div className="mb-3">
              <label>Salary</label>
              <input type="number" step="0.01" className="form-control" value={form.salary || ''} onChange={update('salary')} />
            </div>
            <div className="mb-3">
              <label>Phone</label>
              <input className="form-control" value={form.phone || ''} onChange={update('phone')} />
            </div>
            <div className="mb-3">
              <label>Email</label>
              <input type="email" className="form-control" value={form.email || ''} onChange={update('email')} />
            </div>
            <div className="mb-3">
              <label>Hire Date</label>
              <input type="date" className="form-control" value={form.hireDate || ''} onChange={update('hireDate')} />
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <button className="btn btn-success">Save Employee</button>{' '}
            <Link to="/employees" className="btn btn-secondary">Cancel</Link>
          </form>
        </div>
      </div>
    </div>
  )
}
