import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchLoans } from "../features/loans/loansSlice";
import {
  Search,
  RefreshCcw,
  SlidersHorizontal,
  Plus,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";
import LoanFormModal from "../components/LoanUploadModal";

export default function Loans() {
  const dispatch = useDispatch();
  const { items = [], loading } = useSelector((s) => s.loans);
  const [showModal, setShowModal] = useState(false);
  const token = useSelector((s) => s.auth.token);

  useEffect(() => {
    dispatch(fetchLoans());
  }, [dispatch]);

    
  // ==== Search State ====
  const [search, setSearch] = useState("");

  // Filter rows based on search text (loan number or borrower)
  const filteredRows = items.filter((loan) => {
    const s = search.toLowerCase();
    return (
      (loan.loan_amount || "").toLowerCase().includes(s) ||
      (loan.borrower || "").toLowerCase().includes(s)
    );
  });

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;
  const totalPages = Math.ceil(filteredRows.length / rowsPerPage);
  const currentRows = filteredRows.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  // Reset to page 1 when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  return (
    <div className="flex-1 bg-gray-100 min-h-screen  ">
      {/* ==== Top Dark Header ==== */}
      <div className="bg-gray-900 text-white rounded-t-xl px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className=""></div>
        <div className="flex flex-wrap items-center gap-3">
          {/* 🔎 Search bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search by loan number or borrower name"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-3 py-2 rounded bg-gray-800 placeholder-gray-400 text-sm
                focus:outline-none focus:ring-2 focus:ring-blue-500 w-72 md:w-96 lg:w-[28rem]"
            />
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
          </div>


          <button className="flex items-center gap-1 bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded text-sm">
            <SlidersHorizontal className="w-4 h-4" /> Sort
          </button>
          <button className="flex items-center gap-1 bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded text-sm"
            onClick={() => setSearch("")}
          >
            <RefreshCcw className="w-4 h-4" /> Refresh
          </button>
          <button className="flex items-center gap-1 bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded text-sm font-medium"
            onClick={() => setShowModal(true)}>
            <Plus className="w-4 h-4" /> Create
          </button>
        </div>
      </div>

      {/* ==== Table ==== */}
      <div className="bg-white shadow-lg rounded-b-xl overflow-hidden">
        {loading && (
          <p className="p-4 text-gray-500 text-sm">Loading loans…</p>
        )}

        {!loading && filteredRows.length > 0 && (
          <table className="w-full text-sm text-gray-700">
            <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-6 py-3 text-left">File</th>
                <th className="px-6 py-3 text-left">Loan Amount</th>
                <th className="px-6 py-3 text-left">Borrower</th>
                <th className="px-6 py-3 text-left">Loan Type</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentRows.map((loan) => (
                <tr
                  key={loan.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-3">{loan.filename}</td>
                  <td className="px-6 py-3">{loan.loan_amount}</td>
                  <td className="px-6 py-3">{loan.borrower}</td>
                  <td className="px-6 py-3">{loan.doc_type}</td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3 text-gray-600">
                      <button
                        title="View"
                        className="hover:text-blue-600"
                        onClick={() => alert(`Viewing ${loan.loan_number}`)}
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      <button
                        title="Edit"
                        className="hover:text-green-600"
                        onClick={() => alert(`Editing ${loan.loan_number}`)}
                      >
                        <Pencil className="w-5 h-5" />
                      </button>
                      <button
                        title="Delete"
                        className="hover:text-red-600"
                        onClick={() => alert(`Deleting ${loan.loan_number}`)}
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Pagination */}
        {!loading && filteredRows.length > 0 && (
          <div className="flex items-center justify-between p-4 border-t bg-gray-50">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md disabled:opacity-50 hover:bg-gray-300"
            >
              Prev
            </button>
            <span className="text-gray-600">
              Page {currentPage} of {totalPages || 1}
            </span>
            <button
              onClick={() =>
                setCurrentPage((p) => Math.min(totalPages, p + 1))
              }
              disabled={currentPage === totalPages || totalPages === 0}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md disabled:opacity-50 hover:bg-gray-300"
            >
              Next
            </button>
          </div>
        )}

        {!loading && filteredRows.length === 0 && (
          <p className="p-4 text-gray-500 text-sm">No matching loans found.</p>
        )}
      </div>
      {/* Popup Modal */}
      <LoanFormModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSuccess={() => dispatch(fetchLoans())}
        token={token}
      />
    </div>
  );
}
