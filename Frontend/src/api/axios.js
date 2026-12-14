import axios from "axios";

// Backend mounts its router at /api/v1 (see app.js). Set VITE_API_URL in .env
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1",
  withCredentials: true, // required so the httpOnly "token" cookie is sent/received
  headers: { "Content-Type": "application/json" },
});

// Backend errors look like { success: false, message }
export const getErrorMessage = (error) =>
  error?.response?.data?.message ||
  (error?.request
    ? "Cannot reach the server. Check that the backend is running."
    : error?.message || "Something went wrong. Please try again.");

// The login response can include the password hash; never keep it in state
export const cleanUser = (user) => {
  if (!user) return null;
  // eslint-disable-next-line no-unused-vars
  const { password, ...safe } = user;
  return safe;
};

export default api;
