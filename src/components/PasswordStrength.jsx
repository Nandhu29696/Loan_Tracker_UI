/* ================= src/components/PasswordStrength.jsx ================= */
import React from 'react'

export default function PasswordStrength({ password }) {
    let score = 0
    if (password.length > 5) score++
    if (/[A-Z]/.test(password)) score++
    if (/[0-9]/.test(password)) score++
    if (/[^A-Za-z0-9]/.test(password)) score++
    const strength = ['Weak', 'Fair', 'Good', 'Strong']
    return <div className="text-xs text-gray-600">Strength: {strength[score - 1] || 'Very Weak'}</div>
}