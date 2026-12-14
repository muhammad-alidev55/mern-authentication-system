import "../styles/Technologies.css";
import reactLogo from "../assets/react.svg";

const techData = [
  {
    name: "React",
    image: reactLogo,
    description:
      "Builds the pages you see and keeps them in step with the server, including the forms and the code-entry screen.",
  },
  {
    name: "Node.js",
    image: "https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg",
    description:
      "Runs the server that creates accounts, sends emails and checks your session on every request.",
  },
  {
    name: "Express.js",
    image: "https://cdn.worldvectorlogo.com/logos/express-109.svg",
    description:
      "Defines the API routes for sign-up, verification, sign-in, sign-out and password reset.",
  },
  {
    name: "MongoDB",
    image: "https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg",
    description:
      "Stores accounts. Passwords are saved only as bcrypt hashes, never as plain text.",
  },
];

const Technologies = () => {
  return (
    <section className="technologies" id="stack">
      <div className="section-inner">
        <header className="section-head">
          <h2>What this app is built with</h2>
          <p>A MERN stack: each part has one clear job.</p>
        </header>

        <ul className="tech-list">
          {techData.map((tech) => (
            <li key={tech.name} className="tech-item">
              <img src={tech.image} alt="" loading="lazy" />
              <div>
                <h3 className="tech-name">{tech.name}</h3>
                <p className="tech-description">{tech.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Technologies;
