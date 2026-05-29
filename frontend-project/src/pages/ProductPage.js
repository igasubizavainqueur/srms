// ==========================================
// Product Management Page
// ==========================================

import React, { useState, useEffect } from "react";
import API from "../api";

function ProductPage() {
  const [formData, setFormData] = useState({
    productCode: "", productName: "", quantitySold: "", unitPrice: "",
  });
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");

  // Load all products when page opens
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.log("Error fetching products");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/products", formData);
      setMessage(res.data.message);
      setFormData({ productCode: "", productName: "", quantitySold: "", unitPrice: "" });
      fetchProducts(); // Refresh list
    } catch (err) {
      setMessage("Error adding product");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Product Management</h1>

      {message && (
        <div className="bg-green-100 text-green-700 p-2 rounded mb-4 text-sm">{message}</div>
      )}

      {/* Add Product Form */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-lg font-semibold mb-4">Add New Product</h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 text-sm mb-1">Product Code</label>
              <input type="number" name="productCode" value={formData.productCode} onChange={handleChange} className="w-full p-2 border rounded" placeholder="like 01" required />
            </div>
            <div>
              <label className="block text-gray-700 text-sm mb-1">Product Name</label>
              <input type="text" name="productName" value={formData.productName} onChange={handleChange} className="w-full p-2 border rounded" placeholder="like: compuerr" required />
            </div>
            <div>
              <label className="block text-gray-700 text-sm mb-1">Quantity Sold</label>
              <input type="number" name="quantitySold" value={formData.quantitySold} onChange={handleChange} className="w-full p-2 border rounded" placeholder="like: 5" required />
            </div>
            <div>
              <label className="block text-gray-700 text-sm mb-1">Unit Price (RWF)</label>
              <input type="number" step="0.01" name="unitPrice" value={formData.unitPrice} onChange={handleChange} className="w-full p-2 border rounded" placeholder="like 1500.00 frw" required />
            </div>
          </div>
          <button type="submit" className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded">Add Product</button>
        </form>
      </div>

      {/* Product List */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-lg font-semibold mb-4">All Products</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 text-left text-sm">Code</th>
                <th className="p-2 text-left text-sm">Product Name</th>
                <th className="p-2 text-left text-sm">Quantity Sold</th>
                <th className="p-2 text-left text-sm">Unit Price</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr><td colSpan="4" className="p-4 text-center text-gray-500">No products added yet</td></tr>
              ) : (
                products.map((p) => (
                  <tr key={p.productCode} className="border-b hover:bg-gray-50">
                    <td className="p-2">{p.productCode}</td>
                    <td className="p-2">{p.productName}</td>
                    <td className="p-2">{p.quantitySold}</td>
                    <td className="p-2">{p.unitPrice}</td>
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

export default ProductPage;
