/* ================= src/features/loans/loansSlice.js ================= */
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import API from '../../api/api'

// ------------------- Fetch Loans -------------------
export const fetchLoans = createAsyncThunk('loans/fetchLoans', async () => {
    const res = await API.get('/documents/loans/fetchLoans/')
    return res.data
})

// ------------------- Create Loan -------------------
export const createLoan = createAsyncThunk('loans/createLoan', async (loanData, { rejectWithValue }) => {
    try {
        const formData = new FormData()
        formData.append('loan_number', loanData.loanNumber)
        formData.append('loan_amount', loanData.amount)
        formData.append('borrower', loanData.borrower)
        formData.append('file', loanData.file)
        formData.append('filename', loanData.filename)
        formData.append('file_type', loanData.filetype)
        formData.append('user', 1)

        const res = await API.post('/documents/upload/', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        })
        return res.data
    } catch (err) {
        return rejectWithValue(err.response?.data || err.message)
    }
})

// ------------------- Slice -------------------
const loansSlice = createSlice({
    name: 'loans',
    initialState: { items: [], loading: false, error: null },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // fetchLoans
            .addCase(fetchLoans.pending, (s) => { s.loading = true })
            .addCase(fetchLoans.fulfilled, (s, a) => {
                s.loading = false
                s.items = a.payload
            })
            .addCase(fetchLoans.rejected, (s, a) => {
                s.loading = false
                s.error = a.error
            })

            // ✅ createLoan
            .addCase(createLoan.pending, (s) => { s.loading = true })
            .addCase(createLoan.fulfilled, (s, a) => {
                s.loading = false
                s.items.push(a.payload) // add new loan into state
            })
            .addCase(createLoan.rejected, (s, a) => {
                s.loading = false
                s.error = a.payload
            })
    }
})

export default loansSlice.reducer
