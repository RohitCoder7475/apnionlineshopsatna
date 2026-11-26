import { Link } from "react-router-dom";
import Tilt from "./Tilt.jsx";
import { shop } from "../data/shop.js";
import shopImg from "../assets/shop.jpg";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-in">
        <div>
          <h1>Forms, cards, photos and SIMs. One counter in Satna.</h1>
          <p className="lead">Walk in with your documents and walk out with the work done. We are in front of the ShriRam Darbar Mandir, next to Govt ITI.</p>
          <div className="actions">
            <Link className="btn btn-blue" to="/services">All services</Link>
            <Link className="btn btn-line" to="/contact">Find the shop</Link>
          </div>
        </div>
        <div className="stage">
          <Tilt className="photo">
            <img src={shopImg} alt={`${shop.name} counter in Satna`} />
            <span className="float f1">Rated {shop.rating} on Google</span>
            <span className="float f2">CSC · SIM · Print</span>
          </Tilt>
        </div>
      </div>
    </section>
  );
}
