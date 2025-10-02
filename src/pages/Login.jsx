/* ================= src/pages/Login.jsx ================= */
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { requestLoginOtp } from '../features/auth/authSlice'

export default function Login() {
    const dispatch = useDispatch()
    const { loading, error } = useSelector((s) => s.auth)
    const [form, setForm] = useState({ email: '', password: '' })
    const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
    const onSubmit = (e) => { e.preventDefault(); dispatch(requestLoginOtp(form)) }

    return (
        <div className="flex items-center justify-center">
            <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold mb-4">Sign in</h2>
                <form onSubmit={onSubmit} className="space-y-3">
                    <input name="email" value={form.email} onChange={onChange} placeholder="Email" className="w-full p-3 border rounded" />
                    <input name="password" value={form.password} onChange={onChange} type="password" placeholder="Password" className="w-full p-3 border rounded" />
                    {error && <div className="text-red-600 text-sm">{JSON.stringify(error)}</div>}
                    <button disabled={loading} className="w-full p-3 rounded bg-blue-600 text-white">{loading ? 'Sending OTP...' : 'Send OTP'}</button>
                </form>
                <p className="mt-4 text-center text-sm text-gray-600">
                    Don’t have an account?{" "}
                    <a href="/register" className="text-blue-600 hover:underline">
                        Register here
                    </a>
                </p>
            </div>
        </div>
    )
}