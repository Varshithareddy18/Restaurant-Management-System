import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './AuthContext.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'

import Customers from './pages/Customers.jsx'
import CustomerForm from './pages/CustomerForm.jsx'

import Employees from './pages/Employees.jsx'
import EmployeeForm from './pages/EmployeeForm.jsx'

import Menu from './pages/Menu.jsx'
import MenuForm from './pages/MenuForm.jsx'

import Orders from './pages/Orders.jsx'
import OrderForm from './pages/OrderForm.jsx'

import Bills from './pages/Bills.jsx'
import BillForm from './pages/BillForm.jsx'

import Payments from './pages/Payments.jsx'
import PaymentForm from './pages/PaymentForm.jsx'

function Protected({ children }) {
  return <ProtectedRoute>{children}</ProtectedRoute>
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/" element={<Protected><Dashboard /></Protected>} />

        <Route path="/customers" element={<Protected><Customers /></Protected>} />
        <Route path="/customers/add" element={<Protected><CustomerForm /></Protected>} />
        <Route path="/customers/edit/:id" element={<Protected><CustomerForm /></Protected>} />

        <Route path="/employees" element={<Protected><Employees /></Protected>} />
        <Route path="/employees/add" element={<Protected><EmployeeForm /></Protected>} />
        <Route path="/employees/edit/:id" element={<Protected><EmployeeForm /></Protected>} />

        <Route path="/menu" element={<Protected><Menu /></Protected>} />
        <Route path="/menu/add" element={<Protected><MenuForm /></Protected>} />
        <Route path="/menu/edit/:id" element={<Protected><MenuForm /></Protected>} />

        <Route path="/orders" element={<Protected><Orders /></Protected>} />
        <Route path="/orders/add" element={<Protected><OrderForm /></Protected>} />
        <Route path="/orders/edit/:id" element={<Protected><OrderForm /></Protected>} />

        <Route path="/bills" element={<Protected><Bills /></Protected>} />
        <Route path="/bills/add" element={<Protected><BillForm /></Protected>} />
        <Route path="/bills/edit/:id" element={<Protected><BillForm /></Protected>} />

        <Route path="/payments" element={<Protected><Payments /></Protected>} />
        <Route path="/payments/add" element={<Protected><PaymentForm /></Protected>} />
        <Route path="/payments/edit/:id" element={<Protected><PaymentForm /></Protected>} />
      </Routes>
    </AuthProvider>
  )
}
