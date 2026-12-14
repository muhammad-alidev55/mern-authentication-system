import { useContext, useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import "../styles/OtpVerification.css";
import AuthLayout from "../layout/AuthLayout";
import api, { cleanUser, getErrorMessage } from "../api/axios";
import { Context } from "../context/Context";

const OTP_LENGTH = 5; // backend generates a 5-digit code
const OTP_LIFETIME = 5 * 60 * 1000; // and it expires after 5 minutes

const formatTime = (ms) => {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = String(total % 60).padStart(2, "0");
  return `${m}:${s}`;
};

const OtpVerification = () => {
  const { email } = useParams(); // required by POST /verify-otp
  const { isAuthenticated, setIsAuthenticated, setUser } = useContext(Context);
  const navigate = useNavigate();

  const [digits, setDigits] = useState(Array(OTP_LENGTH).fill(""));
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const inputs = useRef([]);

  const [sentAt] = useState(() => Number(sessionStorage.getItem("otp-sent-at")) || Date.now());
  const [remaining, setRemaining] = useState(() => sentAt + OTP_LIFETIME - Date.now());

  useEffect(() => {
    const timer = setInterval(() => setRemaining(sentAt + OTP_LIFETIME - Date.now()), 1000);
    return () => clearInterval(timer);
  }, [sentAt]);

  useEffect(() => {
    inputs.current[0]?.focus();
  }, []);

  if (isAuthenticated) return <Navigate to="/" replace />;

  const expired = remaining <= 0;

  const handleChange = (index, value) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    setDigits((prev) => prev.map((d, i) => (i === index ? digit : d)));
    if (digit && index < OTP_LENGTH - 1) inputs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index, event) => {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
    if (event.key === "ArrowLeft" && index > 0) inputs.current[index - 1]?.focus();
    if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) inputs.current[index + 1]?.focus();
  };

  const handlePaste = (event) => {
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (!pasted) return;
    event.preventDefault();
    setDigits(Array.from({ length: OTP_LENGTH }, (_, i) => pasted[i] || ""));
    inputs.current[Math.min(pasted.length, OTP_LENGTH - 1)]?.focus();
  };

  // POST /api/v1/verify-otp  { email, Otp }  (note the capital O)
  const handleSubmit = async (event) => {
    event.preventDefault();
    const code = digits.join("");
    if (code.length < OTP_LENGTH) {
      setServerError(`Enter all ${OTP_LENGTH} digits of the code.`);
      return;
    }
    setServerError("");
    setSubmitting(true);
    try {
      const { data } = await api.post("/verify-otp", { email, Otp: code });
      sessionStorage.removeItem("otp-sent-at");
      setUser(cleanUser(data.user));
      setIsAuthenticated(true);
      toast.success(data.message || "Account verified");
      navigate("/");
    } catch (error) {
      setServerError(getErrorMessage(error));
      setDigits(Array(OTP_LENGTH).fill(""));
      inputs.current[0]?.focus();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <h1>Check your email</h1>
      <p className="auth-sub">
        We sent a {OTP_LENGTH}-digit code to <strong className="otp-email">{email}</strong>. Enter it
        below to finish creating your account.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        {serverError && (
          <div className="form-alert" role="alert">
            {serverError}
          </div>
        )}

        <div className="otp-input-container" onPaste={handlePaste}>
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputs.current[index] = el)}
              className="otp-input"
              type="text"
              inputMode="numeric"
              autoComplete={index === 0 ? "one-time-code" : "off"}
              maxLength={1}
              value={digit}
              aria-label={`Digit ${index + 1} of ${OTP_LENGTH}`}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onFocus={(e) => e.target.select()}
            />
          ))}
        </div>

        <p className={`otp-timer ${expired ? "expired" : ""}`}>
          {expired
            ? "This code has expired. Create your account again to get a new one."
            : `Code expires in ${formatTime(remaining)}`}
        </p>

        <button className="btn btn-block" type="submit" disabled={submitting}>
          {submitting ? <span className="spinner" /> : "Verify and continue"}
        </button>
      </form>

      <p className="auth-switch">
        Wrong email?{" "}
        <Link to="/auth?mode=register" className="inline-link">
          Start again
        </Link>
      </p>
    </AuthLayout>
  );
};

export default OtpVerification;
