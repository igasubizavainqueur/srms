// ==========================================
// Sales Management Page
// ==========================================

import React, { useState, useEffect } from "react";
import API from "../api";

function SalesPage() {
  const [formData, setFormData] = useState({
    invoiceNumber: "",
    salesDate: "",
    paymentMethod: "Cash",
    totalAmountPaid: "",
  });
  const [sales, setSales] = useState([]);
  const [message, setMessage] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    try {
      const res = await API.get("/sales");
      setSales(res.data);
    } catch (err) {
      console.log("Error fetching sales");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        const res = await API.put(`/sales/${formData.invoiceNumber}`, formData);
        setMessage(res.data.message);
      } else {
        const res = await API.post("/sales", formData);
        setMessage(res.data.message);
      }
      clearForm();
      fetchSales();
    } catch (err) {
      setMessage("Error saving sale");
    }
  };

  const handleDelete = async (invoiceNumber) => {
    if (window.confirm("Delete this sale?")) {
      try {
        const res = await API.delete(`/sales/${invoiceNumber}`);
        setMessage(res.data.message);
        fetchSales();
      } catch (err) {
        setMessage("Error deleting sale");
      }
    }
  };

  const handleEdit = (sale) => {
    setFormData({
      invoiceNumber: sale.invoiceNumber,
      salesDate: sale.salesDate.split("T")[0],
      paymentMethod: sale.paymentMethod,
      totalAmountPaid: sale.totalAmountPaid,
    });
    setIsEditing(true);
  };

  const clearForm = () => {
    setFormData({ invoiceNumber: "", salesDate: "", paymentMethod: "Cash", totalAmountPaid: "" });
    setIsEditing(false);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Sales Management</h1>

      {message && (
        <div className="bg-green-100 text-green-700 p-2 rounded mb-4 text-sm">{message}</div>
      )}

      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-lg font-semibold mb-4">{isEditing ? "Edit Sale" : "Add New Sale"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 text-sm mb-1">Invoice Number</label>
              <input type="number" name="invoiceNumber" value={formData.invoiceNumber} onChange={handleChange} className="w-full p-2 border rounded" placeholder="like 021" required disabled={isEditing} />
            </div>
            <div>
              <label className="block text-gray-700 text-sm mb-1">Sales Date</label>
              <input type="date" name="salesDate" value={formData.salesDate} onChange={handleChange} className="w-full p-2 border rounded" required />
            </div>
            <div>
              <label className="block text-gray-700 text-sm mb-1">Payment Method</label>
              <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange} className="w-full p-2 border rounded">
                <option value="Cash">Cash</option>
                <option value="Mobile Money">Mobile Money</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Credit Card">Credit Card</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 text-sm mb-1">Total Amount Paid (RWF)</label>
              <input type="number" step="0.01" name="totalAmountPaid" value={formData.totalAmountPaid} onChange={handleChange} className="w-full p-2 border rounded" placeholder="like 50000 frw" required />
            </div>
          </div>
          <div className="flex space-x-2 mt-4">
            <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded">
              {isEditing ? "Update Sale" : "Add Sale"}
            </button>
            {isEditing && (
              <button type="button" onClick={clearForm} className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded">Cancel</button>
            )}
          </div>
        </form>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-lg font-semibold mb-4">All Sales Records</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 text-left text-sm">Invoice #</th>
                <th className="p-2 text-left text-sm">Date</th>
                <th className="p-2 text-left text-sm">Payment Method</th>
                <th className="p-2 text-left text-sm">Total Amount</th>
                <th className="p-2 text-left text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sales.length === 0 ? (
                <tr><td colSpan="5" className="p-4 text-center text-gray-500">No sales records found</td></tr>
              ) : (
                sales.map((sale) => (
                  <tr key={sale.invoiceNumber} className="border-b hover:bg-gray-50">
                    <td className="p-2">{sale.invoiceNumber}</td>
                    <td className="p-2">{new Date(sale.salesDate).toLocaleDateString()}</td>
                    <td className="p-2">{sale.paymentMethod}</td>
                    <td className="p-2">{sale.totalAmountPaid}</td>
                    <td className="p-2">
                      <button onClick={() => handleEdit(sale)} className="bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded text-xs mr-1">Edit</button>
                      <button onClick={() => handleDelete(sale.invoiceNumber)} className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-xs">Delete</button>
                    </td>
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

export default SalesPage;
