/* ================= src/pages/Register.jsx ================= */
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { registerUser } from '../features/auth/authSlice'
import PasswordStrength from '../components/PasswordStrength'

export default function Register() {
    const dispatch = useDispatch()
    const [form, setForm] = useState({ username: '', email: '', password: '', password2: '' })
    const [errors, setErrors] = useState({})

    const validate = () => {
        const errs = {}
        if (!form.username) errs.username = 'Required'
        if (!/^[^@]+@[^@]+$/.test(form.email)) errs.email = 'Invalid email'
        if (form.password !== form.password2) errs.password2 = 'Passwords do not match'
        return errs
    }

    const onSubmit = (e) => {
        e.preventDefault()
        const errs = validate()
        if (Object.keys(errs).length) { setErrors(errs); return }
        dispatch(registerUser(form))
    }

    return (
        <div className="flex items-center justify-center">
            <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold mb-4">Sign in</h2>
                <form onSubmit={onSubmit} className="p-8 space-y-3">
                    <input name="username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} placeholder="Username" className="w-full p-3 border rounded" />
                    {errors.username && <div className="text-red-500 text-sm">{errors.username}</div>}
                    <input name="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" className="w-full p-3 border rounded" />
                    {errors.email && <div className="text-red-500 text-sm">{errors.email}</div>}
                    <input name="password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Password" className="w-full p-3 border rounded" />
                    <PasswordStrength password={form.password} />
                    <input name="password2" type="password" value={form.password2} onChange={(e) => setForm({ ...form, password2: e.target.value })} placeholder="Confirm Password" className="w-full p-3 border rounded" />
                    {errors.password2 && <div className="text-red-500 text-sm">{errors.password2}</div>}
                    <button className="w-full p-3 bg-blue-600 text-white rounded">Register</button>
                </form>
                <p className="mt-4 text-center text-sm text-gray-600">
                    Already have an account?{" "}
                    <a href="/login" className="text-blue-600 hover:underline">
                        Login here
                    </a>
                </p>
            </div>
        </div>
    )
}