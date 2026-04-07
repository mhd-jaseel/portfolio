import "./About.css";

const info = [
  { label: "Role", value: "Full Stack Engineer" },
  { label: "Experience", value: "1+ years" },
  { label: "Projects", value: "1+ shipped" },
  { label: "Status", value: "Available", green: true },
];

const contacts = [
  { label: "Email", value: "mohammejaseel90@gmail.com", href: "mailto:mohammejaseel90@gmail.com" },
  { label: "GitHub", value: "github.com/mhd-jaseel", href: "https://github.com/mhd-jaseel" },
  { label: "LinkedIn", value: "linkedin.com/in/mohammed-jaseel007", href: "https://www.linkedin.com/in/mohammed-jaseel007-323028389" },
];

function About() {
  return (
    <div className="section about-section">
      <div className="sec-head">
        <h2>About</h2>
        <p>A bit about me</p>
      </div>

      <div className="about-layout">
        <div className="about-left">
          <h3 className="statement">
            Crafting scalable and robust digital experiences.
          </h3>
          <p className="bio">
            I'm a MERN stack developer passionate about building end-to-end web applications.
            I design efficient MongoDB schemas, craft lightning-fast Express REST APIs, and build highly responsive React UIs
            with clean state management. I care deeply about writing readable code and delivering
            products that are secure, reliable, and delightful to use.
          </p>

          <div className="contact-list">
            <h4 className="contact-heading">Get in touch</h4>
            {contacts.map((c) => (
              <a className="contact-row" href={c.href} target="_blank" rel="noopener noreferrer" key={c.label}>
                <span className="cr-label">{c.label}</span>
                <span className="cr-val">{c.value}</span>
                <span className="cr-icon">↗</span>
              </a>
            ))}
          </div>
        </div>

        <div className="about-right">
          <div className="info-grid">
            {info.map((item) => (
              <div className="info-card" key={item.label}>
                <div className="info-label">{item.label.toUpperCase()}</div>
                <div className={`info-val ${item.green ? "green" : ""}`}>
                  {item.green && <span className="status-dot"></span>}
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
