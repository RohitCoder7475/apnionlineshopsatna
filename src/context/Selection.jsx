import { createContext, useContext, useState } from "react";
import { waLink } from "../data/shop.js";

const Ctx = createContext(null);
export const useSelection = () => useContext(Ctx);

export function SelectionProvider({ children }) {
  const [picked, setPicked] = useState([]);
  const toggle = (name) =>
    setPicked((p) => (p.includes(name) ? p.filter((n) => n !== name) : [...p, name]));
  const clear = () => setPicked([]);
  const link = picked.length
    ? waLink(`Hello, I'm visiting Apni Online Shop for:\n${picked.map((n) => `- ${n}`).join("\n")}\nPlease tell me which documents to bring.`)
    : waLink();
  return <Ctx.Provider value={{ picked, toggle, clear, link }}>{children}</Ctx.Provider>;
}
