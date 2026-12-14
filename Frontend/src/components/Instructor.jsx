import "../styles/Instructor.css";
import { PROFILE } from "../config";

const linkLabels = {
  github: "GitHub",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  facebook: "Facebook",
};

// "About the developer" section. Edit the text and links in src/config.js
const Instructor = () => {
  const links = Object.entries(PROFILE.links).filter(([, href]) => href);
  const initials = PROFILE.name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <section className="about" id="about">
      <div className="about-inner">
        <div className="about-avatar" aria-hidden="true">
          {initials}
        </div>
        <div className="about-info">
          <h2>{PROFILE.name}</h2>
          <h3>{PROFILE.role}</h3>
          <p>{PROFILE.bio}</p>
          {links.length > 0 && (
            <div className="social-links">
              {links.map(([key, href]) => (
                <a key={key} href={href} target="_blank" rel="noopener noreferrer">
                  {linkLabels[key]}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Instructor;
