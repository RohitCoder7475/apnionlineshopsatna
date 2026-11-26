import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { shop } from "../data/shop.js";

const links = [["/", "Home"], ["/services", "Services"], ["/about", "About"], ["/contact", "Contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>{shop.name}</Link>
        <button className="burger" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <nav className={open ? "links open" : "links"}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
          <a className="btn btn-ink" href={`tel:+91${shop.phones[0]}`}>Call now</a>
        </nav>
      </div>
    </header>
  );
}
