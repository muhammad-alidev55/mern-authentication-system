import { Link } from "react-router-dom";
import "../styles/AuthLayout.css";
import logo from "../assets/img1.png";

const steps = [
  {
    title: "Create your account",
    text: "Add your name, email and a password.",
  },
  {
    title: "Verify your email",
    text: "We send a 5-digit code. It stays valid for 5 minutes.",
  },
  {
    title: "You're signed in",
    text: "Your session sits in a secure cookie that scripts on the page can't read.",
  },
];

// Two-column shell shared by sign in, sign up, OTP, forgot and reset pages
const AuthLayout = ({ children }) => {
  return (
    <div className="auth-shell">
      <aside className="auth-aside">
        <Link to="/" className="auth-brand">
          <img src={logo} alt="" />
          <span>MERN Auth</span>
        </Link>

        <div className="auth-aside-body">
          <h2>Sign up takes about a minute.</h2>
          <ol className="auth-steps">
            {steps.map((step) => (
              <li key={step.title}>
                <strong>{step.title}</strong>
                <span>{step.text}</span>
              </li>
            ))}
          </ol>
        </div>

        <p className="auth-aside-foot">
          Passwords are hashed with bcrypt before they are stored.
        </p>
      </aside>

      <main className="auth-main">
        <div className="auth-card">{children}</div>
      </main>
    </div>
  );
};

export default AuthLayout;
