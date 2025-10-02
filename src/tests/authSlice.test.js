/* ================= tests/authSlice.test.js ================= */
import authReducer, { openOtpModal, closeOtpModal } from '../features/auth/authSlice'

test('open and close otp modal', () => {
    let state = authReducer(undefined, openOtpModal({ email: 'a@test.com', purpose: 'login' }))
    expect(state.otpModal.open).toBe(true)
    state = authReducer(state, closeOtpModal())
    expect(state.otpModal.open).toBe(false)
})
