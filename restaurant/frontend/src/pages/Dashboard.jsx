import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import BgVideo from '../components/BgVideo.jsx'
import { api } from '../api.js'

const cards = [
  { icon: '👥', title: 'Customers', desc: 'Manage customer records', to: '/customers', btn: 'btn-primary' },
  { icon: '👨‍🍳', title: 'Employees', desc: 'Manage employee records', to: '/employees', btn: 'btn-success' },
  { icon: '🍕', title: 'Menu', desc: 'Restaurant Menu', to: '/menu', btn: 'btn-warning' },
  { icon: '📦', title: 'Orders', desc: 'Manage Orders', to: '/orders', btn: 'btn-danger' },
  { icon: '📄', title: 'Bills', desc: 'Manage order bills', to: '/bills', btn: 'btn-primary' },
  { icon: '💳', title: 'Payments', desc: 'Manage payment records', to: '/payments', btn: 'btn-success' }
]

export default function Dashboard() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    api.get('/api/dashboard/stats').then(setStats).catch(() => {})
  }, [])

  const revenue = stats ? Number(stats.revenue).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'

  return (
    <>
      <BgVideo src="/videos/restaurant.mp4" />
      <Navbar />

      <div className="container mt-5">
        <div className="text-center mb-5">
          <h1>Welcome</h1>
          <h5>Restaurant Management Dashboard</h5>
        </div>

        <div className="row g-4">
          {cards.map((c) => (
            <div className="col-md-3" key={c.title}>
              <div className="card shadow text-center p-4">
                <div className="icon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <Link to={c.to} className={`btn ${c.btn}`}>Open</Link>
              </div>
            </div>
          ))}
        </div>

        <div className="row mt-5">
          <div className="col-md-3">
            <div className="card stats-primary text-center p-3">
              <h4>Total Customers</h4>
              <h2>{stats ? stats.customerCount : '...'}</h2>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card stats-success text-center p-3">
              <h4>Employees</h4>
              <h2>{stats ? stats.employeeCount : '...'}</h2>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card stats-warning text-center p-3">
              <h4>Orders</h4>
              <h2>{stats ? stats.orderCount : '...'}</h2>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card stats-danger text-center p-3">
              <h4>Revenue</h4>
              <h2>₹{revenue}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="footer">
        <hr />
        <p>© 2025 Restaurant Management System | Frontend rebuilt with React</p>
      </div>
    </>
  )
}
