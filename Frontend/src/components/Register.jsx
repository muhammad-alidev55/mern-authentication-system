import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api, { getErrorMessage } from "../api/axios";
import PasswordField from "./PasswordField";

const Register = () => {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  // POST /api/v1/register
  // Backend expects { name, email, password, verificationMethod: "email" }
  const onSubmit = async (values) => {
    setServerError("");
    const email = values.email.trim();
    try {
      const { data } = await api.post("/register", {
        name: values.name.trim(),
        email,
        password: values.password,
        verificationMethod: "email",
      });
      toast.success(data.message || "Verification code sent");
      sessionStorage.setItem("otp-sent-at", String(Date.now()));
      // The OTP request needs the email, so carry it in the URL
      navigate(`/otp-verification/${encodeURIComponent(email)}`);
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

      <div className={`field ${errors.name ? "has-error" : ""}`}>
        <label htmlFor="reg-name">Full name</label>
        <input
          id="reg-name"
          type="text"
          autoComplete="name"
          placeholder="Ayesha Khan"
          aria-invalid={!!errors.name}
          {...register("name", {
            required: "Enter your name.",
            minLength: { value: 2, message: "Name is too short." },
          })}
        />
        {errors.name && <span className="field-error">{errors.name.message}</span>}
      </div>

      <div className={`field ${errors.email ? "has-error" : ""}`}>
        <label htmlFor="reg-email">Email</label>
        <input
          id="reg-email"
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
        {errors.email ? (
          <span className="field-error">{errors.email.message}</span>
        ) : (
          <span className="field-hint">We'll send your verification code here.</span>
        )}
      </div>

      <PasswordField
        id="reg-password"
        label="Password"
        autoComplete="new-password"
        placeholder="6 to 32 characters"
        hint="Use 6 to 32 characters."
        error={errors.password}
        {...register("password", {
          required: "Create a password.",
          minLength: { value: 6, message: "Password must be at least 6 characters." },
          maxLength: { value: 32, message: "Password can't be longer than 32 characters." },
        })}
      />

      <button className="btn btn-block" type="submit" disabled={isSubmitting}>
        {isSubmitting ? <span className="spinner" /> : "Create account"}
      </button>
    </form>
  );
};

export default Register;
