import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import { api } from '../api.js'

export default function Menu() {
  const [items, setItems] = useState([])
  const [categories, setCategories] = useState([])
  const [keyword, setKeyword] = useState('')
  const [message, setMessage] = useState(null)

  function load(kw) {
    const query = kw ? `?keyword=${encodeURIComponent(kw)}` : ''
    api.get(`/api/menu${query}`).then(setItems).catch((e) => setMessage({ type: 'danger', text: e.message }))
  }

  useEffect(() => {
    load('')
    api.get('/api/categories').then(setCategories).catch(() => {})
  }, [])

  const categoryName = (id) => categories.find((c) => c.categoryId === id)?.categoryName || id

  function handleSearch(e) {
    e.preventDefault()
    load(keyword)
  }

  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this menu item?')) return
    try {
      const res = await api.del(`/api/menu/${id}`)
      setMessage({ type: 'success', text: res.message })
      load(keyword)
    } catch (e) {
      setMessage({ type: 'danger', text: e.message })
    }
  }

  return (
    <>
      <Navbar showDashboard />
      <div className="container mt-5">
        <div className="card shadow">
          <div className="card-header bg-warning d-flex justify-content-between align-items-center">
            <h2>Menu Management</h2>
            <div className="d-flex gap-2">
              <Link to="/" className="btn btn-light">🏠 Dashboard</Link>
              <a href="/logout" className="btn btn-danger">Logout</a>
            </div>
          </div>
          <div className="card-body">
            {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}

            <div className="row mb-3">
              <div className="col-md-8">
                <form onSubmit={handleSearch}>
                  <div className="input-group">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search menu items"
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                    />
                    <button className="btn btn-primary" type="submit">🔍 Search</button>
                    <button type="button" className="btn btn-secondary" onClick={() => { setKeyword(''); load('') }}>Reset</button>
                  </div>
                </form>
              </div>
              <div className="col-md-4 text-end">
                <Link to="/menu/add" className="btn btn-success">+ Add Menu Item</Link>
              </div>
            </div>

            <table className="table table-bordered table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Category</th>
                  <th>Item Name</th>
                  <th>Description</th>
                  <th>Price</th>
                  <th>Available</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((m, i) => (
                  <tr key={m.itemId}>
                    <td>{i + 1}</td>
                    <td>{categoryName(m.categoryId)}</td>
                    <td>{m.itemName}</td>
                    <td>{m.description}</td>
                    <td>{m.price}</td>
                    <td>{m.availability ? 'Yes' : 'No'}</td>
                    <td>
                      <Link to={`/menu/edit/${m.itemId}`} className="btn btn-warning btn-sm">Edit</Link>{' '}
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(m.itemId)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {items.length === 0 && (
                  <tr><td colSpan={7} className="text-center text-muted">No menu items found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
