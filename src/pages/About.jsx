import Tilt from "../components/Tilt.jsx";
import PageHead from "../components/PageHead.jsx";
import { shop } from "../data/shop.js";
import shopImg from "../assets/shop.jpg";

export default function About() {
  return (
    <>
      <PageHead title="About the shop" text="A small CSC and online service counter in Satna." />
      <section className="sec">
        <div className="wrap split">
          <Tilt className="photo"><img src={shopImg} alt={`${shop.name} counter`} loading="lazy" /></Tilt>
          <div>
            <p>{shop.name} handles government forms, certificates, Aadhar updates, SIM cards, printing and everyday stationery under one roof.</p>
            <p>We explain each job in plain words, tell you which documents to bring, and finish the work while you wait wherever possible.</p>
            <ul className="ticks">
              <li>Authorised CSC services</li>
              <li>Fast and reliable work</li>
              <li>{shop.rating} rating on Google from {shop.reviews} reviews</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
