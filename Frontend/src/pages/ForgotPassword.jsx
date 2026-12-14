import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import "../styles/ForgotPassword.css";
import AuthLayout from "../layout/AuthLayout";
import api, { getErrorMessage } from "../api/axios";

const ForgotPassword = () => {
  const [sentTo, setSentTo] = useState("");
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  // POST /api/v1/password/forget  { email }
  const onSubmit = async ({ email }) => {
    setServerError("");
    try {
      const { data } = await api.post("/password/forget", { email: email.trim() });
      toast.success(data.message || "Reset link sent");
      setSentTo(email.trim());
    } catch (error) {
      setServerError(getErrorMessage(error));
    }
  };

  if (sentTo) {
    return (
      <AuthLayout>
        <h1>Check your inbox</h1>
        <p className="auth-sub">
          If an account exists for <strong className="otp-email">{sentTo}</strong>, a password reset
          link is on its way. The link works for a short time, so open it soon.
        </p>
        <div className="notice">
          Can't find it? Look in your spam folder, or{" "}
          <button type="button" onClick={() => setSentTo("")}>
            send it again
          </button>
          .
        </div>
        <p className="auth-switch">
          <Link to="/auth" className="inline-link">
            Back to sign in
          </Link>
        </p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <h1>Forgot your password?</h1>
      <p className="auth-sub">
        Enter the email you signed up with and we'll send you a link to choose a new password.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {serverError && (
          <div className="form-alert" role="alert">
            {serverError}
          </div>
        )}
        <div className={`field ${errors.email ? "has-error" : ""}`}>
          <label htmlFor="forgot-email">Email</label>
          <input
            id="forgot-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            {...register("email", {
              required: "Enter your email address.",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email address." },
            })}
          />
          {errors.email && <span className="field-error">{errors.email.message}</span>}
        </div>
        <button className="btn btn-block" type="submit" disabled={isSubmitting}>
          {isSubmitting ? <span className="spinner" /> : "Send reset link"}
        </button>
      </form>

      <p className="auth-switch">
        Remembered it?{" "}
        <Link to="/auth" className="inline-link">
          Back to sign in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default ForgotPassword;
