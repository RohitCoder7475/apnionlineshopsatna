import { Link } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import ServiceRow from "../components/ServiceRow.jsx";
import Tilt from "../components/Tilt.jsx";
import { groups, shop, quickPicks } from "../data/shop.js";
import shopImg from "../assets/shop.jpg";

const steps = [
  ["Tick your work", "Pick services from the list on this site."],
  ["Send it on WhatsApp", "One tap sends your list to the shop."],
  ["Bring the documents", "We reply with exactly what you need, then you visit."],
];

export default function Home() {
  return (
    <>
      <Hero />
      <section className="sec alt">
        <div className="wrap picker">
          <div>
            <h2>What do you need today?</h2>
            <p className="lead">Tick your work and send the list to us. We will reply with the documents to bring.</p>
            <Link className="btn btn-line" to="/services">See all services</Link>
          </div>
          <div className="sheet"><div className="sheet-list">{quickPicks.map((n) => <ServiceRow key={n} name={n} />)}</div></div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2>How it works</h2>
          <ol className="steps">
            {steps.map(([t, d], i) => (
              <li key={t}><span className="n">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="sec alt">
        <div className="wrap">
          <h2>Four counters, one shop</h2>
          <div className="cats">
            {groups.map((g) => (
              <Link to="/services" key={g.title} className="cat">
                <strong>{g.title}</strong>
                <span>{g.items.slice(0, 4).join(", ")}{g.items.length > 4 ? " and more" : ""}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap split">
          <Tilt className="photo"><img src={shopImg} alt={`${shop.name} counter`} loading="lazy" /></Tilt>
          <div>
            <h2>Visit us</h2>
            <p>{shop.address}</p>
            <p>Call {shop.phones.join(" or ")}.</p>
            <Link className="btn btn-ink" to="/contact">Directions and contact</Link>
          </div>
        </div>
      </section>
    </>
  );
}
