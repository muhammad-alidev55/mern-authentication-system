import "../styles/Footer.css";
import fb from "../assets/fb.png";
import yt from "../assets/yt.png";
import git from "../assets/git.png";
import linkedin from "../assets/linkedin.png";
import { APP_NAME, PROFILE } from "../config";

const socials = [
  { key: "facebook", label: "Facebook", icon: fb },
  { key: "youtube", label: "YouTube", icon: yt },
  { key: "linkedin", label: "LinkedIn", icon: linkedin },
  { key: "github", label: "GitHub", icon: git },
].filter((s) => PROFILE.links[s.key]);

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          <h2>{APP_NAME}</h2>
          <p>Email-verified sign-up, secure sessions and password reset, built with the MERN stack.</p>
        </div>

        {socials.length > 0 && (
          <div className="footer-social">
            <h3>Find me online</h3>
            <div className="social-icons">
              {socials.map((s) => (
                <a
                  key={s.key}
                  href={PROFILE.links[s.key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={s.label}
                >
                  <img src={s.icon} alt="" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
