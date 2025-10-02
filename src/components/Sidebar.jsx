import React from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, FileText } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-gray-100 flex flex-col">
      <div className="p-6 text-2xl font-bold text-white">LoanTrack</div>

      <nav className="flex-1 px-4 space-y-2">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-2 rounded-lg transition 
             ${
               isActive
                 ? "bg-blue-600 text-white"
                 : "text-gray-300 hover:bg-gray-800 hover:text-white"
             }`
          }
        >
          <LayoutDashboard className="w-5 h-5" />
          Dashboard
        </NavLink>

        <NavLink
          to="/loans"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-2 rounded-lg transition 
             ${
               isActive
                 ? "bg-blue-600 text-white"
                 : "text-gray-300 hover:bg-gray-800 hover:text-white"
             }`
          }
        >
          <FileText className="w-5 h-5" />
          Loans
        </NavLink>
      </nav>

      <div className="p-4 text-xs text-gray-500 border-t border-gray-800">
        © {new Date().getFullYear()} LoanTrack
      </div>
    </aside>
  );
}
