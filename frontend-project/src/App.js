// ==========================================
// Main App Component - Manages all pages and navigation
// ==========================================

import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Import all page components
import LoginPage from "./pages/LoginPage";
import CustomerPage from "./pages/CustomerPage";
import ProductPage from "./pages/ProductPage";
import SalesPage from "./pages/SalesPage";
import ReportsPage from "./pages/ReportsPage";

// Import the navigation bar component
import Navbar from "./components/Navbar";

function App() {
  // State to track if user is logged in
  // Start as false (not logged in)
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");

  // This function runs when login is successful
  const handleLogin = (user) => {
    setIsLoggedIn(true);
    setUsername(user);
  };

  // This function runs when user clicks Logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
  };

  // If not logged in, show only the Login page
  if (!isLoggedIn) {
    return (
      <Router>
        <Routes>
          <Route path="*" element={<LoginPage onLogin={handleLogin} />} />
        </Routes>
      </Router>
    );
  }

  // If logged in, show Navbar + all other pages
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        {/* Navbar shows on every page after login */}
        <Navbar username={username} onLogout={handleLogout} />

        {/* Main content area */}
        <div className="container mx-auto p-4">
          <Routes>
            {/* When user visits /, go to Customer page */}
            <Route path="/" element={<Navigate to="/customers" />} />
            <Route path="/customers" element={<CustomerPage />} />
            <Route path="/products" element={<ProductPage />} />
            <Route path="/sales" element={<SalesPage />} />
            <Route path="/reports" element={<ReportsPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
