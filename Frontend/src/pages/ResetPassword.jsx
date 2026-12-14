import { useContext, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import "../styles/ResetPassword.css";
import AuthLayout from "../layout/AuthLayout";
import PasswordField from "../components/PasswordField";
import api, { cleanUser, getErrorMessage } from "../api/axios";
import { Context } from "../context/Context";

const ResetPassword = () => {
  const { token } = useParams(); // from the emailed link /password/reset/:token
  const { setIsAuthenticated, setUser } = useContext(Context);
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm();

  // PUT /api/v1/password/reset/:token  { password, confirmPassword }
  const onSubmit = async ({ password, confirmPassword }) => {
    setServerError("");
    try {
      const { data } = await api.put(`/password/reset/${token}`, { password, confirmPassword });
      // Backend signs the user in after a successful reset
      setUser(cleanUser(data.user));
      setIsAuthenticated(true);
      toast.success(data.message || "Password updated");
      navigate("/");
    } catch (error) {
      setServerError(getErrorMessage(error));
    }
  };

  return (
    <AuthLayout>
      <h1>Choose a new password</h1>
      <p className="auth-sub">Pick a password you haven't used elsewhere. You'll be signed in right after.</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {serverError && (
          <div className="form-alert" role="alert">
            {serverError}{" "}
            <Link to="/password/forgot" className="inline-link">
              Request a new link
            </Link>
          </div>
        )}

        <PasswordField
          id="reset-password"
          label="New password"
          autoComplete="new-password"
          placeholder="6 to 32 characters"
          error={errors.password}
          {...register("password", {
            required: "Enter a new password.",
            minLength: { value: 6, message: "Password must be at least 6 characters." },
            maxLength: { value: 32, message: "Password can't be longer than 32 characters." },
          })}
        />

        <PasswordField
          id="reset-confirm"
          label="Confirm new password"
          autoComplete="new-password"
          placeholder="Repeat the password"
          error={errors.confirmPassword}
          {...register("confirmPassword", {
            required: "Repeat your new password.",
            validate: (value) => value === getValues("password") || "Passwords don't match.",
          })}
        />

        <button className="btn btn-block" type="submit" disabled={isSubmitting}>
          {isSubmitting ? <span className="spinner" /> : "Update password"}
        </button>
      </form>

      <p className="auth-switch">
        <Link to="/auth" className="inline-link">
          Back to sign in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default ResetPassword;
