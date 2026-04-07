import "./Projects.css";

const projects = [
  {
    icon: "🛍",
    title: "E-commerce Platform",
    desc: "Full-stack shopping app with cart, Stripe payments, JWT auth and admin dashboard.",
    tags: ["React", "Node.js", "MongoDB", "Stripe", "Redux"],
    bg: "#1a1200",
    github: "https://github.com/mhd-jaseel/project",
    demo: "https://kmsupermarket.online/"
  },
  {
    icon: "✨",
    title: "Personal Portfolio",
    desc: "Interactive developer portfolio with modern glassmorphism UI, advanced animations, and responsive layouts.",
    tags: ["React", "Vite", "CSS3", "JavaScript"],
    bg: "#1a0b00",
  },
  {
    icon: "🚂",
    title: "Train Booking System",
    desc: "A responsive train reservation interface featuring modern booking forms, structured ticket selection, and schedule lookups.",
    tags: ["HTML5", "CSS3", "Bootstrap"],
    bg: "#120a00",
    github: "https://github.com/mhd-jaseel/train-booking",
  },
  {
    title: "Coming Soon...",
    desc: "A scalable MERN stack application currently under development. More details will be revealed upon release.",
    tags: ["Research", "Design", "Development"],
    bg: "transparent"
  },
];

function Projects() {
  return (
    <div className="section">
      <div className="sec-head">
        <h2>Projects</h2>
        <p>Full-stack apps built with MERN</p>
      </div>

      <div className="proj-grid">
        {projects.map((p) => (
          <div className="proj-card" key={p.title}>
            <div className="proj-top">
              {p.icon ? (
                <div className="proj-icon" style={{ background: p.bg }}>{p.icon}</div>
              ) : (
                <div style={{ width: "48px", height: "48px" }}></div>
              )}
              {p.demo && <span className="live-badge">live</span>}
            </div>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <div className="tags">
              {p.tags.map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </div>
            {(p.github || p.demo) && (
              <div className="proj-links">
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="proj-link">
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                    Code
                  </a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="proj-link">
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                    Live Demo
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
