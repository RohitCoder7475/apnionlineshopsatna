import PageHead from "../components/PageHead.jsx";
import { shop, waLink, mapQuery } from "../data/shop.js";

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" text="Call, message on WhatsApp, or walk in." />
      <section className="sec">
        <div className="wrap contact">
          <div className="sheet">
            <h2>Phone</h2>
            {shop.phones.map((p) => <a key={p} className="big" href={`tel:+91${p}`}>{p}</a>)}
            <a className="btn btn-blue" href={waLink()} target="_blank" rel="noreferrer">Message on WhatsApp</a>
            <h2>Address</h2>
            <p>{shop.address}</p>
            <a className="btn btn-line" target="_blank" rel="noreferrer"
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}>Open in Google Maps</a>
          </div>
          <iframe title="Shop location map" loading="lazy" src={`https://www.google.com/maps?q=${mapQuery}&output=embed`} />
        </div>
      </section>
    </>
  );
}
