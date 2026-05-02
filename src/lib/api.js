import axios from "axios";

const API = axios.create({
  // baseURL: "http://localhost:5000/api",
// baseURL:"https://5302v7h3-5000.inc1.devtunnels.ms/api",
baseURL:"http://inventory-api.bynix.in/api",
});

API.interceptors.request.use((req) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");

    if (token) {
      req.headers.Authorization = `Bearer ${token}`;
    }
  }
  return req;
});

export default API;