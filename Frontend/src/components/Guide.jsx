import "../styles/Guide.css";

const articles = [
  {
    title: "Why we verify your email",
    body: [
      "When you create an account, we send a 5-digit code to the email address you entered. Typing it in proves the address is yours, so nobody can sign up with someone else's email.",
      "The code is valid for 5 minutes. If it runs out, create your account again and we'll send a fresh one. Accounts that are never verified are removed automatically.",
    ],
  },
  {
    title: "How your session works",
    body: [
      "After you sign in, the server gives your browser a small token stored in an httpOnly cookie. Scripts running on the page can't read that cookie, which protects you if a malicious script ever lands on a site.",
      "Each time you open the app, it asks the server whether the cookie is still valid. If it has expired, you're sent back to the sign-in page.",
    ],
  },
  {
    title: "If you forget your password",
    body: [
      "Choose “Forgot your password?” on the sign-in page and enter your email. We send a one-time link that opens the reset page.",
      "The link stops working after 15 minutes, and it can only be used once. When you save a new password you're signed in straight away.",
    ],
  },
  {
    title: "Keeping your account safe",
    body: [
      "Use a password you don't use anywhere else, between 6 and 32 characters. A few unrelated words are easier to remember and harder to guess than a short word with a number.",
      "Never share your verification code or reset link with anyone, and sign out when you use a shared computer.",
    ],
  },
];

const Guide = () => {
  return (
    <section className="guide" id="guide">
      <div className="section-inner">
        <header className="section-head">
          <h2>How your account stays secure</h2>
          <p>Four things worth knowing about signing up, signing in and recovering your account.</p>
        </header>

        <div className="guide-grid">
          {articles.map((article) => (
            <article key={article.title}>
              <h3>{article.title}</h3>
              {article.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Guide;
