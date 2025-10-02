/* ================= src/App.jsx ================= */
import React, { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Layout from './components/Layout'
import PublicRoute from './components/PublicRoute'
import PrivateRoute from './components/PrivateRoute'
import OTPModal from './components/OTPModal'
import { useDispatch } from 'react-redux'
import { setUser } from './features/auth/authSlice'
import Loans from './pages/Loans'

export default function App() {
  const dispatch = useDispatch()
  useEffect(() => {
    // try to restore user from token
    const token = localStorage.getItem('authToken')
    if (token) {
      console.log('token found, restoring user...', token);
      
      // If your backend supports a /me endpoint, call it and set user. For demo set basic user
      dispatch(setUser({ email: 'restored-user@example.com' }))
    }
  }, [dispatch])

  return (
    <>
      <OTPModal />
      <Routes>
        <Route path="/" element={<Layout />}> 
          <Route path="register" element={<PublicRoute><Register /></PublicRoute>} />
          <Route path="login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="loans" element={<PrivateRoute><Loans /></PrivateRoute>} />
        </Route>
      </Routes>
    </>
  )
}