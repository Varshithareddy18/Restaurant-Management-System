import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { api } from '../api.js'

const empty = { categoryId: '', itemName: '', description: '', price: '', availability: true }

export default function MenuForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const [form, setForm] = useState(empty)
  const [categories, setCategories] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/categories').then(setCategories).catch(() => {})
    if (isEdit) {
      api.get(`/api/menu/${id}`).then(setForm).catch((e) => setError(e.message))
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
      categoryId: form.categoryId ? Number(form.categoryId) : null,
      availability: form.availability === true || form.availability === 'true'
    }
    try {
      if (isEdit) {
        await api.put(`/api/menu/${id}`, payload)
      } else {
        await api.post('/api/menu', payload)
      }
      navigate('/menu')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-header bg-warning">
          <h3>Add / Edit Menu Item</h3>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label>Category</label>
              <select className="form-select" required value={form.categoryId ?? ''} onChange={update('categoryId')}>
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c.categoryId} value={c.categoryId}>{c.categoryName}</option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label>Item Name</label>
              <input className="form-control" required value={form.itemName || ''} onChange={update('itemName')} />
            </div>

            <div className="mb-3">
              <label>Description</label>
              <textarea className="form-control" value={form.description || ''} onChange={update('description')} />
            </div>

            <div className="mb-3">
              <label>Price</label>
              <input type="number" step="0.01" className="form-control" required value={form.price || ''} onChange={update('price')} />
            </div>

            <div className="mb-3">
              <label>Availability</label>
              <select className="form-select" value={String(form.availability)} onChange={update('availability')}>
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <button className="btn btn-success">Save</button>{' '}
            <Link to="/menu" className="btn btn-secondary">Cancel</Link>
          </form>
        </div>
      </div>
    </div>
  )
}
