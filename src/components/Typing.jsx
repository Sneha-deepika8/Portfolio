import { useState, useEffect } from "react";
import { ROLES } from "../data";

export default function Typing() {
  const [i, setI] = useState(0);
  const [len, setLen] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = ROLES[i];
    const wait = !del && len === word.length ? 1400 : del ? 35 : 75;
    const t = setTimeout(() => {
      if (!del && len === word.length) setDel(true);
      else if (del && len === 0) { setDel(false); setI((i + 1) % ROLES.length); }
      else setLen(len + (del ? -1 : 1));
    }, wait);
    return () => clearTimeout(t);
  }, [i, len, del]);
  return <p className="type">{ROLES[i].slice(0, len)}|</p>;
}
