import { useState, useEffect } from "react";
import { ACCENTS } from "../data";

export default function ThemeTools() {
  const [theme, setTheme] = useState("dark");
  const [accent, setAccent] = useState(0);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => {
    document.documentElement.style.setProperty("--violet", ACCENTS[accent][0]);
    document.documentElement.style.setProperty("--pink", ACCENTS[accent][1]);
  }, [accent]);
  return (
    <span className="tools">
      <button className="ghost" aria-label="Switch light or dark theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? "☀️ Light" : "🌙 Dark"}</button>
      {ACCENTS.map((a, n) =>
        <button key={n} className="dot" aria-label={"Colour theme " + (n + 1)} style={{ background: "linear-gradient(135deg," + a[0] + "," + a[1] + ")", outline: n === accent ? "2px solid " + a[1] : "none" }} onClick={() => setAccent(n)}></button>)}
    </span>
  );
}
