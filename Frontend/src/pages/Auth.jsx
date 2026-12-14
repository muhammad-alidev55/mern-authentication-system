import { useContext, useState } from "react";
import { Navigate, useSearchParams } from "react-router-dom";
import "../styles/Auth.css";
import AuthLayout from "../layout/AuthLayout";
import Login from "../components/Login";
import Register from "../components/Register";
import { Context } from "../context/Context";

const Auth = () => {
  const { isAuthenticated, authLoading } = useContext(Context);
  const [params] = useSearchParams();
  const [mode, setMode] = useState(params.get("mode") === "register" ? "register" : "login");

  if (authLoading) {
    return (
      <div className="page-loader">
        <span className="spinner" />
      </div>
    );
  }
  if (isAuthenticated) return <Navigate to="/" replace />;

  const isLogin = mode === "login";

  return (
    <AuthLayout>
      <div className="auth-tabs" role="tablist" aria-label="Sign in or create account">
        <button
          type="button"
          role="tab"
          aria-selected={isLogin}
          className={isLogin ? "active" : ""}
          onClick={() => setMode("login")}
        >
          Sign in
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={!isLogin}
          className={!isLogin ? "active" : ""}
          onClick={() => setMode("register")}
        >
          Create account
        </button>
      </div>

      <h1>{isLogin ? "Welcome back" : "Create your account"}</h1>
      <p className="auth-sub">
        {isLogin
          ? "Sign in with the email and password you registered with."
          : "Fill in your details. We'll email you a code to confirm it's you."}
      </p>

      {isLogin ? <Login /> : <Register />}

      <p className="auth-switch">
        {isLogin ? "New here?" : "Already have an account?"}{" "}
        <button type="button" onClick={() => setMode(isLogin ? "register" : "login")}>
          {isLogin ? "Create an account" : "Sign in"}
        </button>
      </p>
    </AuthLayout>
  );
};

export default Auth;
