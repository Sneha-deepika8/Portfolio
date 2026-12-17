import { useState, useEffect } from "react";
import { LINKS } from "../data";
import { openLink, go } from "./utils";
import ThemeTools from "./ThemeTools";

export default function Nav() {
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      let current = "";
      ["about", "skills", "experience", "projects", "contact"].forEach(id => {
        if (document.getElementById(id).getBoundingClientRect().top < 200) current = id;
      });
      const max = document.documentElement.scrollHeight - innerHeight;
      if (max > 0 && scrollY >= max - 5) current = "contact";
      setActive(current);
      setProgress(max > 0 ? (scrollY / max) * 100 : 0);
    };
    addEventListener("scroll", onScroll);
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav>
      <ThemeTools />
      {openLink(LINKS.GitHub, "GitHub")}
      {["about", "skills", "experience", "projects", "contact"].map(id =>
        <button key={id} className={active === id ? "on" : ""} onClick={() => go(id)}>{id[0].toUpperCase() + id.slice(1)}</button>)}
      <div className="bar" style={{ width: progress + "%" }}></div>
    </nav>
  );
}
