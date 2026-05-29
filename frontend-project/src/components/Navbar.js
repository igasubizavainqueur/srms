// ==========================================
// Navigation Bar - Shows links to all pages
// ==========================================

import React from "react";
import { Link, useLocation } from "react-router-dom";

// Navbar receives username and onLogout function from App.js
function Navbar({ username, onLogout }) {
  // Get the current URL so we can highlight the active link
  const location = useLocation();

  // Helper function to check if a link is active
  const isActive = (path) => {
    return location.pathname === path
      ? "bg-blue-700 text-white"
      : "text-blue-200 hover:bg-blue-600 hover:text-white";
  };

  return (
    <nav className="bg-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* App name on the left */}
          <div className="font-bold text-lg">SRMS</div>

          {/* Navigation links in the middle */}
          <div className="flex space-x-2">
            <Link
              to="/customers"
              className={`px-3 py-2 rounded text-sm font-medium ${isActive("/customers")}`}
            >
              Customers
            </Link>
            <Link
              to="/products"
              className={`px-3 py-2 rounded text-sm font-medium ${isActive("/products")}`}
            >
              Products
            </Link>
            <Link
              to="/sales"
              className={`px-3 py-2 rounded text-sm font-medium ${isActive("/sales")}`}
            >
              Sales
            </Link>
            <Link
              to="/reports"
              className={`px-3 py-2 rounded text-sm font-medium ${isActive("/reports")}`}
            >
              Reports
            </Link>
          </div>

          {/* Username and Logout button on the right */}
          <div className="flex items-center space-x-3">
            <span className="text-sm">Welcome, {username}</span>
            <button
              onClick={onLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
