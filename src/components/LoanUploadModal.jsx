/* ================= src/components/LoanUploadModal.jsx ================= */
import React, { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { createLoan, fetchLoans } from "../features/loans/loansSlice"

export default function LoanUploadModal({ isOpen, onClose }) {
  const dispatch = useDispatch()
  const { loading } = useSelector((s) => s.loans)

  const [loanNumber, setLoanNumber] = useState("")
  const [amount, setAmount] = useState("")
  const [borrower, setBorrower] = useState("")
  const [file, setFile] = useState(null)
  const [errors, setErrors] = useState({})

  const validate = () => {
    let errs = {}
    if (!loanNumber.trim()) errs.loanNumber = "Loan Number is required"
    if (!amount.trim()) errs.amount = "Amount is required"
    if (!borrower.trim()) errs.borrower = "Borrower is required"
    if (!file) errs.file = "File is required"
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    const loanData = {
      loanNumber,
      amount,
      borrower,
      file,
      filename: file.name,
      filetype: file.type,
    }

    const result = await dispatch(createLoan(loanData))
    if (createLoan.fulfilled.match(result)) {
      dispatch(fetchLoans()) // refresh list
      handleClose()
    }
  }

  const handleClose = () => {
    setLoanNumber("")
    setAmount("")
    setBorrower("")
    setFile(null)
    setErrors({})
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-[400px]">
        <h2 className="text-xl font-semibold mb-4">Add Loan</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block">Loan Number</label>
            <input
              type="text"
              value={loanNumber}
              onChange={(e) => setLoanNumber(e.target.value)}
              className="w-full border rounded px-2 py-1"
            />
            {errors.loanNumber && <p className="text-red-500 text-sm">{errors.loanNumber}</p>}
          </div>
          <div>
            <label className="block">Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border rounded px-2 py-1"
            />
            {errors.amount && <p className="text-red-500 text-sm">{errors.amount}</p>}
          </div>
          <div>
            <label className="block">Borrower</label>
            <input
              type="text"
              value={borrower}
              onChange={(e) => setBorrower(e.target.value)}
              className="w-full border rounded px-2 py-1"
            />
            {errors.borrower && <p className="text-red-500 text-sm">{errors.borrower}</p>}
          </div>
          <div>
            <label className="block">Upload File</label>
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              className="w-full"
            />
            {errors.file && <p className="text-red-500 text-sm">{errors.file}</p>}
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={handleClose}
              className="px-3 py-1 rounded bg-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-3 py-1 rounded bg-blue-600 text-white"
            >
              {loading ? "Saving..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
