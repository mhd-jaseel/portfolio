import "./Home.css";
import avatar from "../assets/jaseel.jpeg";

function Home({ setActive }) {
  return (
    <div className="section home">
      <div className="home-content">
        <div className="home-text">
          <div className="badge">
            <span className="dot" />
            Open to work
          </div>

          <h1>
            MERN Stack<br />
            <em>Developer</em>
          </h1>

          <p className="stack">
            <span>MongoDB</span> · <span>Express.js</span> · <span>React</span> · <span>Node.js</span>
          </p>

          <p className="hero-desc">
            I build full-stack web applications — from database schema to REST APIs
            to polished React UIs. Clean code, fast APIs, great UX.
          </p>

          <div className="btn-row">
            <button className="btn-primary" onClick={() => setActive("projects")}>
              View projects <span className="arrow">→</span>
            </button>
            <button className="btn-outline" onClick={() => setActive("about")}>
              About me
            </button>
          </div>
        </div>
        <div className="home-photo">
          <img src={avatar} alt="Developer Avatar" className="profile-img" />
        </div>
      </div>

      <div className="mern-bar">
        {[
          { letter: "M", word: "MongoDB" },
          { letter: "E", word: "Express" },
          { letter: "R", word: "React" },
          { letter: "N", word: "Node.js" },
        ].map(({ letter, word }) => (
          <div className="mern-cell" key={letter}>
            <div className="mern-letter">{letter}</div>
            <div className="mern-word">{word}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
