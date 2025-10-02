/* ================= src/features/auth/authSlice.js ================= */
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import API from '../../api/api'

const initialState = {
    user: null,
    loading: false,
    error: null,
    otpModal: { open: false, email: null, purpose: null },
}

// register request -> open otp modal
export const registerUser = createAsyncThunk('auth/registerUser', async (payload, { rejectWithValue }) => {
    try {
        const res = await API.post('/accounts/register/', payload)
        return res.data
    } catch (err) {
        return rejectWithValue(err.response?.data || err.message)
    }
})

// verify otp for registration
export const verifyRegisterOtp = createAsyncThunk('auth/verifyRegisterOtp', async (payload, { rejectWithValue }) => {
    try {
        const res = await API.post('/accounts/verify-otp/', payload)
        return res.data
    } catch (err) {
        return rejectWithValue(err.response?.data || err.message)
    }
})

// login request for OTP
export const requestLoginOtp = createAsyncThunk('auth/requestLoginOtp', async (payload, { rejectWithValue }) => {
    try {
        const res = await API.post('/accounts/login/request-otp/', payload)
        return res.data
    } catch (err) {
        return rejectWithValue(err.response?.data || err.message)
    }
})

// verify login OTP
export const verifyLoginOtp = createAsyncThunk('auth/verifyLoginOtp', async (payload, { rejectWithValue }) => {
    try {
        const res = await API.post('/accounts/login/verify-otp/', payload)
        return res.data
    } catch (err) {
        return rejectWithValue(err.response?.data || err.message)
    }
})

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        openOtpModal(state, action) {
            state.otpModal = { open: true, ...action.payload }
        },
        closeOtpModal(state) {
            state.otpModal = { open: false, email: null, purpose: null }
        },
        logout(state) {
            state.user = null
            localStorage.removeItem('authToken')
            localStorage.removeItem('refreshToken')
        },
        setUser(state, action) {
            state.user = action.payload
        }
    },
    extraReducers(builder) {
        builder
            .addCase(registerUser.pending, (state) => { state.loading = true; state.error = null })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.loading = false
                // server likely sends message; open otp modal for register
                state.otpModal = { open: true, email: action.meta.arg.email, purpose: 'register' }
            })
            .addCase(registerUser.rejected, (state, action) => { state.loading = false; state.error = action.payload })

            .addCase(verifyRegisterOtp.pending, (state) => { state.loading = true; state.error = null })
            .addCase(verifyRegisterOtp.fulfilled, (state, action) => {
                state.loading = false
                state.otpModal = { open: false, email: null, purpose: null }
                // optionally server returns created user
            })
            .addCase(verifyRegisterOtp.rejected, (state, action) => { state.loading = false; state.error = action.payload })

            .addCase(requestLoginOtp.pending, (state) => { state.loading = true; state.error = null })
            .addCase(requestLoginOtp.fulfilled, (state, action) => {
                state.loading = false
                state.otpModal = { open: true, email: action.meta.arg.email, purpose: 'login' }
            })
            .addCase(requestLoginOtp.rejected, (state, action) => { state.loading = false; state.error = action.payload })

            .addCase(verifyLoginOtp.pending, (state) => { state.loading = true; state.error = null })
            .addCase(verifyLoginOtp.fulfilled, (state, action) => {
                state.loading = false
                // assume server responds with token and user
                const token = action.payload.token || action.payload.access || null
                const refreshtoken = action.payload.token || action.payload.refresh || null
                if (token) localStorage.setItem('authToken', token); localStorage.setItem('refreshToken', refreshtoken)
                state.user = action.payload.user || { email: action.meta.arg.email }
                state.otpModal = { open: false, email: null, purpose: null }
            })
            .addCase(verifyLoginOtp.rejected, (state, action) => { state.loading = false; state.error = action.payload })
    }
})
export const resendOtp = createAsyncThunk('auth/resendOtp', async (payload, { rejectWithValue }) => {
    try { const res = await API.post('/accounts/resend-otp/', payload); return res.data }
    catch (err) { return rejectWithValue(err.response?.data || err.message) }
})
export const { openOtpModal, closeOtpModal, logout, setUser } = authSlice.actions
export default authSlice.reducer
