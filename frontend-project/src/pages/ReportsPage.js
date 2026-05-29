// ==========================================
// Reports Page
// ==========================================

import React, { useState, useEffect } from "react";
import API from "../api";

function ReportsPage() {
  const [allSales, setAllSales] = useState([]);
  const [reportData, setReportData] = useState([]);
  const [reportType, setReportType] = useState("All");
  const [totalAmount, setTotalAmount] = useState(0);
  const [error, setError] = useState("");

  // Load all sales when page opens
  useEffect(() => {
    fetchAllSales();
  }, []);

  const fetchAllSales = async () => {
    try {
      const res = await API.get("/sales");
      setAllSales(res.data);
      setReportData(res.data);
      setReportType("All");
      calculateTotal(res.data);
    } catch (err) {
      setError("Could not load sales data. Is the backend running?");
    }
  };

  const fetchReport = async (type) => {
    setError("");
    try {
      let res;
      if (type === "daily") res = await API.get("/sales/reports/daily");
      else if (type === "weekly") res = await API.get("/sales/reports/weekly");
      else if (type === "monthly") res = await API.get("/sales/reports/monthly");
      else {
        setReportData(allSales);
        setReportType("All");
        calculateTotal(allSales);
        return;
      }

      setReportData(res.data);
      setReportType(type.charAt(0).toUpperCase() + type.slice(1));
      calculateTotal(res.data);
    } catch (err) {
      setError("Error fetching report. Check backend.");
    }
  };

  const calculateTotal = (data) => {
    const total = data.reduce((sum, sale) => sum + parseFloat(sale.totalAmountPaid || 0), 0);
    setTotalAmount(total);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Sales Reports</h1>

      {error && (
        <div className="bg-red-100 text-red-700 p-2 rounded mb-4 text-sm">{error}</div>
      )}

      <div className="flex flex-wrap gap-2 mb-6">
        <button onClick={() => fetchReport("all")} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">All Sales</button>
        <button onClick={() => fetchReport("daily")} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded">Daily Report</button>
        <button onClick={() => fetchReport("weekly")} className="bg-green-700 hover:bg-green-800 text-white font-bold py-2 px-4 rounded">Weekly Report</button>
        <button onClick={() => fetchReport("monthly")} className="bg-purple-700 hover:bg-purple-800 text-white font-bold py-2 px-4 rounded">Monthly Report</button>
      </div>

      {reportData.length > 0 ? (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold mb-2">{reportType} Report - {reportData.length} sale(s)</h2>
          <p className="text-sm text-gray-600 mb-4">Total Amount: <strong>{totalAmount.toFixed(2)} RWF</strong></p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-2 text-left text-sm">Invoice #</th>
                  <th className="p-2 text-left text-sm">Date</th>
                  <th className="p-2 text-left text-sm">Payment Method</th>
                  <th className="p-2 text-left text-sm">Amount (RWF)</th>
                </tr>
              </thead>
              <tbody>
                {reportData.map((sale) => (
                  <tr key={sale.invoiceNumber} className="border-b hover:bg-gray-50">
                    <td className="p-2">{sale.invoiceNumber}</td>
                    <td className="p-2">{new Date(sale.salesDate).toLocaleDateString()}</td>
                    <td className="p-2">{sale.paymentMethod}</td>
                    <td className="p-2">{Number(sale.totalAmountPaid).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-lg shadow-md text-center text-gray-500">
          No sales found. Go to <strong>Sales</strong> page to add sales first.
        </div>
      )}
    </div>
  );
}

export default ReportsPage;
