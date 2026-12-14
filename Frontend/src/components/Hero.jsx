import { useContext } from "react";
import "../styles/Hero.css";
import { Context } from "../context/Context";

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
};

const Hero = () => {
  const { user } = useContext(Context);
  const firstName = user?.name?.trim().split(/\s+/)[0] || "there";

  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-copy">
          <h1>Welcome back, {firstName}.</h1>
          <p>
            You're signed in. This page is only visible to verified accounts. Scroll down to see how
            your sign-in works, what protects your account, and what this app is built with.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#guide">
              Read the security guide
            </a>
            <a className="btn btn-outline" href="#stack">
              See the tech stack
            </a>
          </div>
        </div>

        <aside className="account-card" aria-label="Your account">
          <div className="account-card-head">
            <span className="avatar" aria-hidden="true">
              {firstName.charAt(0).toUpperCase()}
            </span>
            <div>
              <h2>{user?.name}</h2>
              <span className={`badge ${user?.accountVerified ? "ok" : ""}`}>
                {user?.accountVerified ? "Email verified" : "Not verified"}
              </span>
            </div>
          </div>
          <dl>
            <div>
              <dt>Email</dt>
              <dd>{user?.email || "—"}</dd>
            </div>
            <div>
              <dt>Member since</dt>
              <dd>{formatDate(user?.createdAt)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
};

export default Hero;
