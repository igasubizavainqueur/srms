// ==========================================
// Navigation Bar
// ==========================================

import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar({ username, onLogout }) {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path
      ? "bg-indigo-700 text-white"
      : "text-indigo-200 hover:bg-indigo-500 hover:text-white";
  };

  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="font-bold text-lg">SRMS</div>

          <div className="flex space-x-2">
            <Link to="/customers" className={`px-3 py-2 rounded text-sm font-medium ${isActive("/customers")}`}>Customers</Link>
            <Link to="/products" className={`px-3 py-2 rounded text-sm font-medium ${isActive("/products")}`}>Products</Link>
            <Link to="/sales" className={`px-3 py-2 rounded text-sm font-medium ${isActive("/sales")}`}>Sales</Link>
            <Link to="/reports" className={`px-3 py-2 rounded text-sm font-medium ${isActive("/reports")}`}>Reports</Link>
          </div>

          <button onClick={onLogout} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm font-medium">Logout</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
