import PageHead from "../components/PageHead.jsx";
import ServiceRow from "../components/ServiceRow.jsx";
import { groups } from "../data/shop.js";

export default function Services() {
  return (
    <>
      <PageHead title="Services" text="Tick everything you need. Your list is sent to us in one WhatsApp message." />
      <section className="sec">
        <div className="wrap">
          {groups.map((g) => (
            <div className="sheet group" key={g.title}>
              <h2>{g.title}</h2>
              <div className="sheet-list">{g.items.map((n) => <ServiceRow key={n} name={n} />)}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
