import { useState } from "react";
import { EMAIL } from "../data";
import { toast } from "./utils";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const copy = (text, done) => navigator.clipboard.writeText(text).then(() => toast(done), () => toast("Copy failed, please select the text"));
  const send = e => {
    e.preventDefault();
    location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Hello from " + name) + "&body=" + encodeURIComponent(msg);
  };
  return (
    <form onSubmit={send} style={{ maxWidth: 520, margin: "20px auto" }}>
      <input aria-label="Your name" placeholder="Your name" value={name} onChange={e => setName(e.target.value)} required />
      <textarea aria-label="Your message" placeholder="Your message" rows="4" value={msg} onChange={e => setMsg(e.target.value)} required></textarea>
      <button className="btn on" type="submit">Open in email app</button>
      <button className="btn ghost" type="button" onClick={() => copy(EMAIL, "Email copied")}>Copy my email</button>
    </form>
  );
}
