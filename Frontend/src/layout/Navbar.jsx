import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../styles/Navbar.css";
import logo from "../assets/img1.png";
import api, { getErrorMessage } from "../api/axios";
import { Context } from "../context/Context";
import { APP_NAME } from "../config";

const Navbar = () => {
  const { user, setUser, setIsAuthenticated } = useContext(Context);
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);

  // GET /api/v1/logout (clears the cookie on the server)
  const handleLogout = async () => {
    setBusy(true);
    try {
      const { data } = await api.get("/logout");
      toast.success(data.message || "Signed out");
    } catch (error) {
      // If the cookie already expired the server answers with an error; we still sign out locally
      if (error?.response) toast.info("Your session had already ended.");
      else {
        toast.error(getErrorMessage(error));
        setBusy(false);
        return;
      }
    }
    setUser(null);
    setIsAuthenticated(false);
    navigate("/auth");
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <img src={logo} alt="" />
          <span>{APP_NAME}</span>
        </Link>

        <nav className="navbar-links" aria-label="Page sections">
          <a href="#guide">Security guide</a>
          <a href="#stack">Tech stack</a>
          <a href="#about">About</a>
        </nav>

        <div className="navbar-user">
          <span className="navbar-name">{user?.name}</span>
          <button className="btn btn-outline navbar-logout" onClick={handleLogout} disabled={busy}>
            {busy ? "Signing out…" : "Sign out"}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
