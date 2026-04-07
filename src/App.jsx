import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import About from "./components/About";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [active, setActive] = useState("home");

  const renderSection = () => {
    switch (active) {
      case "home": return <Home setActive={setActive} />;
      case "projects": return <Projects />;
      case "skills": return <Skills />;
      case "about": return <About />;
      default: return <Home setActive={setActive} />;
    }
  };

  return (
    <div className="app">
      <div className="wrap">
        <Navbar active={active} setActive={setActive} />
        <main>{renderSection()}</main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
