import { useState, useEffect } from "react";

export default function Stats() {
  const [k, setK] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setK(v => v >= 20 ? (clearInterval(t), 20) : v + 1), 60);
    return () => clearInterval(t);
  }, []);
  const items = [[8.0, "CGPA", 1], [4, "Projects", 0], [3, "Certifications", 0], [7, "Months of training", 0]];
  return <div className="stats">{items.map(([n, label, d]) =>
    <div className="card" key={label}><strong>{(n * k / 20).toFixed(d)}</strong>{label}</div>)}</div>;
}
