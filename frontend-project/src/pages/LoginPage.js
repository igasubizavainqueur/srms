// ==========================================
// Login Page
// ==========================================

import React, { useState } from "react";
import API from "../api";

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { username, password });
      if (res.data.success) {
        onLogin(res.data.username);
      } else {
        setError(res.data.message);
      }
    } catch (err) {
      setError("Cannot connect to server");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h1 className="text-2xl font-bold text-center text-blue-800 mb-2">
          Sales Record Management System
        </h1>
        <p className="text-center text-gray-500 mb-6">Please login to continue</p>

        {error && (
          <div className="bg-red-100 text-red-700 p-2 rounded mb-4 text-sm">{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Username</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full p-2 border rounded" placeholder="Enter username" required />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-2 border rounded" placeholder="Enter password" required />
          </div>
          <button type="submit" className="w-full bg-blue-800 hover:bg-blue-900 text-white font-bold py-2 px-4 rounded">Login</button>
        </form>

        <p className="text-xs text-gray-400 text-center mt-4">Hint: user / user123</p>
      </div>
    </div>
  );
}

export default LoginPage;
