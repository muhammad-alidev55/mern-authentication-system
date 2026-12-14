import { useContext, useEffect } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import api, { cleanUser } from "./api/axios";
import { Context } from "./context/Context";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import OtpVerification from "./pages/OtpVerification";

const App = () => {
  const { setIsAuthenticated, setUser, setAuthLoading } = useContext(Context);

  // On every page load, ask the backend whether the cookie session is still valid
  useEffect(() => {
    let active = true;
    const fetchUser = async () => {
      try {
        const { data } = await api.get("/get-user");
        if (!active) return;
        setUser(cleanUser(data.user));
        setIsAuthenticated(true);
      } catch {
        // Backend answers 400 "User not logged in." when there is no valid cookie
        if (!active) return;
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        if (active) setAuthLoading(false);
      }
    };
    fetchUser();
    return () => {
      active = false;
    };
  }, [setUser, setIsAuthenticated, setAuthLoading]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/password/forgot" element={<ForgotPassword />} />
        {/* Must match the link the backend emails: FRONTEND_URL/password/reset/:token */}
        <Route path="/password/reset/:token" element={<ResetPassword />} />
        <Route path="/otp-verification/:email" element={<OtpVerification />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer position="top-right" theme="colored" autoClose={4000} />
    </Router>
  );
};

export default App;
