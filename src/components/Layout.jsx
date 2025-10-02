import React, { useState, useRef, useEffect } from "react";
import { Link, Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";
import Sidebar from "./Sidebar";
import { Menu, X, User } from "lucide-react";

export default function Layout() {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  // ======== Mobile swipe logic ========
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = null;
  };
  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchEndX.current - touchStartX.current;
    if (diff > 80 && touchStartX.current < 40) setSidebarOpen(true);
    else if (diff < -80) setSidebarOpen(false);
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // ======== Close profile menu on outside click ========
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className="flex h-screen bg-gray-50"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Desktop Sidebar */}
      {user && (
        <div className="hidden md:flex">
          <Sidebar />
        </div>
      )}

      {/* Mobile Sidebar */}
      {user && (
        <div
          className={`fixed inset-0 z-40 flex md:hidden transition ${
            sidebarOpen ? "visible" : "invisible"
          }`}
        >
          <div
            className={`fixed inset-0 bg-black/40 transition-opacity duration-300 ${
              sidebarOpen ? "opacity-100" : "opacity-0"
            }`}
            onClick={() => setSidebarOpen(false)}
          />
          <div
            className={`relative flex-1 max-w-xs w-full bg-gray-900 transform transition-transform duration-300 ease-in-out ${
              sidebarOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <button
              onClick={() => setSidebarOpen(false)}
              className="absolute top-4 right-4 text-gray-300 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
            <Sidebar />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* ======= Header ======= */}
        <header className="relative z-50 flex items-center justify-between bg-white shadow px-4 py-3">
          {/* Left: logo & menu */}
          <div className="flex items-center gap-3">
            {user && (
              <button
                onClick={() => setSidebarOpen(true)}
                className="md:hidden p-2 text-gray-600 hover:bg-gray-200 rounded-lg"
              >
                <Menu className="w-6 h-6" />
              </button>
            )}
            <Link to="/dashboard" className="font-bold text-xl text-gray-800">
              LoanTrack
            </Link>
          </div>

          {/* Right: profile */}
          {user && (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                className="flex items-center gap-2 p-1.5 rounded-full border border-gray-300 hover:bg-gray-100 transition"
              >
                <User className="w-6 h-6 text-gray-600" />
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200">
                  <div className="px-4 py-3 border-b">
                    <p className="text-sm text-gray-500">Signed in as</p>
                    <p className="text-sm font-medium text-gray-800 truncate">
                      {user.email}
                    </p>
                  </div>
                  <button
                    onClick={() => dispatch(logout())}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 rounded-b-lg"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </header>

        {/* ======= Page Content ======= */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
