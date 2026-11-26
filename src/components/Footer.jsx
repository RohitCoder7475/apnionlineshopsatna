import { Link } from "react-router-dom";
import { shop } from "../data/shop.js";
export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div><h3>{shop.name}</h3><p>{shop.address}</p></div>
        <div><h3>Pages</h3>
          <p><Link to="/services">Services</Link></p>
          <p><Link to="/about">About</Link></p>
          <p><Link to="/contact">Contact</Link></p>
        </div>
        <div><h3>Call</h3>{shop.phones.map((p) => <p key={p}><a href={`tel:+91${p}`}>{p}</a></p>)}</div>
      </div>
      <p className="copy">© {new Date().getFullYear()} {shop.name}, Satna</p>
    </footer>
  );
}
