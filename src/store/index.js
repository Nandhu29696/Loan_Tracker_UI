/* ================= src/store/index.js ================= */
import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import loansReducer from '../features/loans/loansSlice'

const store = configureStore({
    reducer: { auth: authReducer, loans: loansReducer },
})

export default store