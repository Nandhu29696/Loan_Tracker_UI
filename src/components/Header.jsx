import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { useState } from "react";
import { User, Settings, LogOut } from "lucide-react";

export default function Header() {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md px-6 py-3 flex justify-between items-center">
      {/* Logo */}
      <h1 className="text-xl font-bold text-blue-600">LoanTrack</h1>

      {/* Right section */}
      <div className="relative">
        {!user ? (
          <div className="space-x-4">
            <a href="/register" className="text-gray-700 hover:text-blue-600">
              Register
            </a>
            <a href="/login" className="text-gray-700 hover:text-blue-600">
              Login
            </a>
          </div>
        ) : (
          <div>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg hover:bg-gray-200"
            >
              <User className="w-5 h-5 text-gray-600" />
              <span className="font-medium">{user.email}</span>
            </button>

            {/* Dropdown */}
            {menuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200 z-50">
                <div className="px-4 py-2 text-sm text-gray-600 border-b">
                  Signed in as <br />
                  <span className="font-semibold">{user.username}</span>
                </div>
                <a
                  href="/settings"
                  className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100"
                >
                  <Settings className="w-4 h-4" /> Settings
                </a>
                <button
                  onClick={() => dispatch(logout())}
                  className="w-full flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50"
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
