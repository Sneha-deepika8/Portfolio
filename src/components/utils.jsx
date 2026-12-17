export const go = id => document.getElementById(id).scrollIntoView({ behavior: "smooth" });

export function toast(msg) {
  const d = document.createElement("div");
  d.className = "toast"; d.setAttribute("role", "status"); d.textContent = msg;
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 2600);
}

export const openLink = (url, name) => url
  ? <a className="btn ghost link" href={url} target="_blank" rel="noreferrer">{name}</a>
  : <button className="btn ghost link" onClick={() => toast(name + " link not added yet")}>{name}</button>;
