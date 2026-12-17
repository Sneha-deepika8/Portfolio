import { useState } from "react";
import { COLORS, SKILLS, ICONS } from "../data";
import { LOGOS, LOGO_FOR, EMOJI } from "../logos";

export default function Skills() {
  const [tab, setTab] = useState("All");
  const [q, setQ] = useState("");
  const list = (tab === "All" ? [...new Set(Object.values(SKILLS).flat())] : SKILLS[tab]).filter(x => x.toLowerCase().includes(q.toLowerCase()));
  return (
    <section id="skills">
      <h2>My Skills</h2>
      <div className="chips">
        {Object.keys(ICONS).map(k =>
          <button key={k} className={k === tab ? "on" : ""} onClick={() => setTab(k)}>{ICONS[k]} {k}</button>)}
      </div>
      <input className="search" aria-label="Search skills" placeholder="🔍 Search skills" value={q} onChange={e => setQ(e.target.value)} />
      {!list.length && <p className="center muted">No matching skill in this tab.</p>}
      <div className="grid skill-grid">
        {list.map((s, n) =>
          <div key={tab + s} className="skill" style={{ "--c": COLORS[n % 4] }}><b>{LOGO_FOR[s] ? <img src={LOGOS[LOGO_FOR[s]]} alt="" /> : EMOJI[s] || s[0]}</b>{s}</div>)}
      </div>
    </section>
  );
}
