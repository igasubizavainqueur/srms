// ==========================================
// api.js - Axios setup with base URL
// ==========================================

import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export default API;
