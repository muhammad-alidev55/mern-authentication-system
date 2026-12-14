import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import api, { cleanUser, getErrorMessage } from "../api/axios";
import { Context } from "../context/Context";
import PasswordField from "./PasswordField";

const Login = () => {
  const { setIsAuthenticated, setUser } = useContext(Context);
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  // POST /api/v1/login  { email, password }
  const onSubmit = async (values) => {
    setServerError("");
    try {
      const { data } = await api.post("/login", {
        email: values.email.trim(),
        password: values.password,
      });
      setUser(cleanUser(data.user));
      setIsAuthenticated(true);
      toast.success(data.message || "Signed in");
      navigate("/");
    } catch (error) {
      setServerError(getErrorMessage(error));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {serverError && (
        <div className="form-alert" role="alert">
          {serverError}
        </div>
      )}

      <div className={`field ${errors.email ? "has-error" : ""}`}>
        <label htmlFor="login-email">Email</label>
        <input
          id="login-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={!!errors.email}
          {...register("email", {
            required: "Enter your email address.",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Enter a valid email address.",
            },
          })}
        />
        {errors.email && <span className="field-error">{errors.email.message}</span>}
      </div>

      <PasswordField
        id="login-password"
        label="Password"
        autoComplete="current-password"
        placeholder="Your password"
        error={errors.password}
        {...register("password", { required: "Enter your password." })}
      />

      <p className="forgot-link">
        <Link to="/password/forgot">Forgot your password?</Link>
      </p>

      <button className="btn btn-block" type="submit" disabled={isSubmitting}>
        {isSubmitting ? <span className="spinner" /> : "Sign in"}
      </button>
    </form>
  );
};

export default Login;
