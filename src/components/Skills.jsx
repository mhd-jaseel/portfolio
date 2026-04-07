import { useEffect, useRef } from "react";
import "./Skills.css";

const frontend = [
  { name: "React.js", pct: 90 },
  { name: "JavaScript (ES6+)", pct: 88 },
  { name: "HTML & CSS", pct: 85 },
  { name: "Redux / Context", pct: 78 },
  { name: "Tailwind CSS", pct: 75 },
  { name: "Bootstrap", pct: 85 },
];

const backend = [
  { name: "Node.js", pct: 88 },
  { name: "Express.js", pct: 85 },
  { name: "MongoDB", pct: 83 },
  { name: "REST APIs", pct: 87 },
  { name: "JWT Auth", pct: 80 },
  { name: "Git & GitHub", pct: 82 },
];

function SkillGroup({ title, skills }) {
  const refs = useRef([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      refs.current.forEach((el) => {
        if (el) el.style.width = el.dataset.pct + "%";
      });
    }, 80);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="skill-group">
      <div className="sg-title">{title}</div>
      {skills.map((s, i) => (
        <div className="skill-row" key={s.name}>
          <span className="skill-name">{s.name}</span>
          <div className="skill-bar">
            <div
              className="skill-fill"
              data-pct={s.pct}
              ref={(el) => (refs.current[i] = el)}
              style={{ width: "0%" }}
            />
          </div>
          <span className="skill-pct">{s.pct}%</span>
        </div>
      ))}
    </div>
  );
}

function Skills() {
  return (
    <div className="section">
      <div className="sec-head">
        <h2>Skills</h2>
        <p>My MERN toolbox</p>
      </div>
      <div className="skills-wrap">
        <SkillGroup title="Frontend" skills={frontend} />
        <SkillGroup title="Backend & database" skills={backend} />
      </div>
    </div>
  );
}

export default Skills;
