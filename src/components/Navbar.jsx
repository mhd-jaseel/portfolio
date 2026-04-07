import "./Navbar.css";

const links = ["home", "projects", "skills", "about"];

function Navbar({ active, setActive }) {
  return (
    <nav className="navbar">
      <div className="logo">
        Mohammed Jaseel <span>// MERN</span>
      </div>
      <div className="nav-links">
        {links.map((link) => (
          <a
            href={`#${link}`}
            key={link}
            className={active === link ? "active" : ""}
            onClick={(e) => { e.preventDefault(); setActive(link); }}
          >
            {link.charAt(0).toUpperCase() + link.slice(1)}
          </a>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
