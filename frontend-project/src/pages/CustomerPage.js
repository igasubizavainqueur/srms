// ==========================================
// Customer Management Page
// ==========================================

import React, { useState, useEffect } from "react";
import API from "../api";

function CustomerPage() {
  const [formData, setFormData] = useState({
    customerNumber: "", firstName: "", lastName: "", telephone: "", address: "",
  });
  const [customers, setCustomers] = useState([]);
  const [message, setMessage] = useState("");

  // Load all customers when page opens
  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res = await API.get("/customers");
      setCustomers(res.data);
    } catch (err) {
      console.log("Error fetching customers");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/customers", formData);
      setMessage(res.data.message);
      setFormData({ customerNumber: "", firstName: "", lastName: "", telephone: "", address: "" });
      fetchCustomers(); // Refresh list
    } catch (err) {
      setMessage("Error adding customer");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Customer Management</h1>

      {message && (
        <div className="bg-green-100 text-green-700 p-2 rounded mb-4 text-sm">{message}</div>
      )}

      {/* Add Customer Form */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-lg font-semibold mb-4">Add New Customer</h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 text-sm mb-1">Customer Number</label>
              <input type="number" name="customerNumber" value={formData.customerNumber} onChange={handleChange} className="w-full p-2 border rounded" placeholder="like 001" required />
            </div>
            <div>
              <label className="block text-gray-700 text-sm mb-1">First Name</label>
              <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full p-2 border rounded" placeholder="firstname" required />
            </div>
            <div>
              <label className="block text-gray-700 text-sm mb-1">Last Name</label>
              <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full p-2 border rounded" placeholder="lastname" required />
            </div>
            <div>
              <label className="block text-gray-700 text-sm mb-1">Telephone</label>
              <input type="text" name="telephone" value={formData.telephone} onChange={handleChange} className="w-full p-2 border rounded" placeholder="+250 700 000 00" required />
            </div>
            <div className="md:col-span-2">
              <label className="block text-gray-700 text-sm mb-1">Address</label>
              <textarea name="address" value={formData.address} onChange={handleChange} className="w-full p-2 border rounded" placeholder="rwanda-gicumbi" rows="2" required></textarea>
            </div>
          </div>
          <button type="submit" className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded">Add Customer</button>
        </form>
      </div>

      {/* Customer List */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-lg font-semibold mb-4">All Customers</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 text-left text-sm">#</th>
                <th className="p-2 text-left text-sm">First Name</th>
                <th className="p-2 text-left text-sm">Last Name</th>
                <th className="p-2 text-left text-sm">Telephone</th>
                <th className="p-2 text-left text-sm">Address</th>
              </tr>
            </thead>
            <tbody>
              {customers.length === 0 ? (
                <tr><td colSpan="5" className="p-4 text-center text-gray-500">No customers added yet</td></tr>
              ) : (
                customers.map((c) => (
                  <tr key={c.customerNumber} className="border-b hover:bg-gray-50">
                    <td className="p-2">{c.customerNumber}</td>
                    <td className="p-2">{c.firstName}</td>
                    <td className="p-2">{c.lastName}</td>
                    <td className="p-2">{c.telephone}</td>
                    <td className="p-2">{c.address}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default CustomerPage;
