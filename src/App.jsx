import { useState, useEffect } from "react";
import { LINKS, REPOS, COLORS, PROJECTS, PHOTO } from "./data";
import { openLink, go } from "./components/utils";
import Typing from "./components/Typing";
import Skills from "./components/Skills";
import Stats from "./components/Stats";
import ContactForm from "./components/ContactForm";
import Nav from "./components/Nav";

export default function App() {
  const [filter, setFilter] = useState("All");
  const [showUp, setShowUp] = useState(false);
  useEffect(() => {
    const seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("show")));
    document.querySelectorAll("section").forEach(el => { el.classList.add("reveal"); seen.observe(el); });
    const move = e => {
      document.documentElement.style.setProperty("--x", e.clientX + "px");
      document.documentElement.style.setProperty("--y", e.clientY + "px");
    };
    const scroll = () => setShowUp(scrollY > 500);
    addEventListener("pointermove", move);
    addEventListener("scroll", scroll);
    return () => { seen.disconnect(); removeEventListener("pointermove", move); removeEventListener("scroll", scroll); };
  }, []);
  return (
    <>
      <div className="bg" aria-hidden="true"><i style={{ "--c": "#7c4dff", top: "-20vmax", left: "-15vmax" }}></i><i style={{ "--c": "#ff4d9d", top: "25vh", right: "-25vmax", animationDelay: "-6s" }}></i><i style={{ "--c": "#00c2d1", bottom: "-30vmax", left: "5vw", animationDelay: "-11s" }}></i></div>
      <div className="glow" aria-hidden="true"></div>
      {showUp && <button className="up" aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}>↑</button>}
      <Nav />

      <header>
        <div className="hero">
          <div className="intro">
            <span className="pill">👋 Hello, I am</span>
            <h1>Snehadeepika Sangireddy</h1>
            <Typing />
            <p className="lead">I build web applications with Java, Spring Boot, React.js and MySQL.</p>
            <div className="actions">
              <button className="btn" onClick={() => go("projects")}>View my projects</button>
              <button className="btn" onClick={() => go("contact")}>Contact me</button>
              {openLink(LINKS.GitHub, "GitHub")}
            </div>
          </div>
          <div className="portrait">
            <div className="frame"><img src={PHOTO} alt="Snehadeepika Sangireddy" /></div>
          </div>
        </div>
        <div className="ticker" aria-hidden="true"><div>{[0, 1].map(k => <span key={k}>Java ✦ Spring Boot ✦ React.js ✦ MySQL ✦ REST APIs ✦ Servlets ✦ JSP ✦ Hibernate ✦ Git ✦&nbsp;</span>)}</div></div>
      </header>

      <section id="about">
        <h2>About Me</h2>
        <p className="center">I am a B.Tech Computer Science graduate with hands-on experience building and testing
        web applications with Java, Spring Boot, REST APIs, MySQL and web technologies. I love learning,
        solving problems and building reliable, user-focused applications.</p>
        <div className="grid" style={{ marginTop: 26 }}>
          <div className="card" style={{ "--c": "#ff9f43" }}>
            <h3>🎓 B.Tech, Computer Science and Engineering</h3>
            <p className="muted">Sri Krishnadevaraya University College of Engineering and Technology<br />2022 – 2026 · CGPA 8.0/10</p>
          </div>
          <div className="card" style={{ "--c": "#00c2d1" }}>
            <h3>🏅 Certifications</h3>
            <ul>
              <li>HackerRank: SQL (Intermediate)</li>
              <li>Postman: API Fundamentals Student Expert</li>
              <li>Oracle: Java Foundation / Java Explorer Badge</li>
            </ul>
          </div>
        </div>
        <Stats />
      </section>

      <Skills />

      <section id="experience">
        <h2>Training Experience</h2>
        <div className="card" style={{ "--c": "#ff4d9d" }}>
          <h3>Full Stack Developer Trainee · TAP Academy</h3>
          <p className="muted">Jan 2026 – Jul 2026 · Bengaluru, Karnataka</p>
          <ul>
            <li>Built Java web applications with Spring Boot, Hibernate, JDBC and MySQL</li>
            <li>Developed and tested REST API workflows using Postman</li>
            <li>Debugged application and database issues</li>
            <li>Followed SDLC and Agile practices with Git, GitHub and Maven</li>
          </ul>
        </div>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <div className="chips" style={{ marginBottom: 22 }}>
          {["All", "Spring Boot", "React.js", "Servlets"].map(f =>
            <button key={f} className={f === filter ? "on" : "ghost"} onClick={() => setFilter(f)}>{f}</button>)}
        </div>
        <div className="grid">
          {PROJECTS.filter(p => filter === "All" || p.tags.includes(filter)).map((p, n) =>
            <div className="card" key={p.name} style={{ "--c": COLORS[n] }}>
              <h3>{p.name}</h3>
              <p className="muted">{p.sub}</p>
              <ul>{p.points.map(x => <li key={x}>{x}</li>)}</ul>
              {p.tags.map(t => <span className="tag" key={t}>{t}</span>)}
              <div>{openLink(REPOS[p.name], "View code")}</div>
            </div>)}
        </div>
      </section>

      <footer id="contact">
        <h3>Let's work together 🚀</h3>
        <p>📧 <a href="mailto:sangireddysnehadeepika59@gmail.com">sangireddysnehadeepika59@gmail.com</a></p>
        <p>📱 <a href="tel:+918309166580">+91-8309166580</a></p>
        <p>📍 Andhra Pradesh, India</p>
        <ContactForm />
        <p>{Object.entries(LINKS).filter(([, url]) => url).map(([name, url]) =>
          <a key={name} href={url} target="_blank" rel="noreferrer" style={{ margin: 10 }}>{name}</a>)}</p>
      </footer>
    </>
  );
}
