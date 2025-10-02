/* ================= src/components/PublicRoute.jsx ================= */
import React from 'react'
import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function PublicRoute({ children }) {
  const user = useSelector((s) => s.auth.user)
  if (user) return <Navigate to="/dashboard" replace />
  return children
}
