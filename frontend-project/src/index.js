// ==========================================
// React Entry Point - This is where React starts
// ==========================================

import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";  // Import Tailwind styles
import App from "./App";

// Find the div with id="root" in index.html
// and put our React app inside it
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
