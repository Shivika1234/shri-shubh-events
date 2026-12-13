import Icon from "../components/Icon";
import Banner from "../components/Banner";
import Reveal from "../components/Reveal";
import CTA from "../components/CTA";
import { images, services, occasions } from "../_data/site";

export const metadata = {
  title: "Our Services · Shri Shubh Events & Catering",
  description:
    "Complete celebration packages — marriage garden, theme decoration, designer lighting, premium vegetarian catering, seating and full event hosting.",
};

export default function Services() {
  return (
    <>
      <Banner title="Our Services" crumb="Services" image={images.stage} />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What We Offer</span>
            <h2>Catering &amp; Events, Covered End to End</h2>
            <div className="ornament"><span>✦</span></div>
            <p>
              We bring premium catering, decoration and lighting to any marriage
              garden or venue — and if you need a setting, our own Kusum Devi
              Marriage Garden is ready too. One caring team, every detail covered.
            </p>
          </div>
          <div className="grid grid-3">
            {services.map((s, i) => (
              <Reveal key={s.title} className="card" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="icon"><Icon name={s.icon} /></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream2">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Perfect For</span>
            <h2>Occasions We Specialise In</h2>
            <div className="ornament"><span>✦</span></div>
          </div>
          <div className="grid grid-3">
            {occasions.map((o, i) => (
              <Reveal key={o.title} className="card occ" style={{ transitionDelay: `${i * 50}ms` }}>
                <div className="emoji"><Icon name={o.icon} /></div>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal className="split-media">
            <img src={images.foodSpread} alt="Catering buffet spread" />
            <span className="frame" />
          </Reveal>
          <Reveal className="split-body">
            <span className="eyebrow">How It Works</span>
            <h2>Simple, Stress-Free Planning</h2>
            <ul className="card" style={{ listStyle: "none", padding: "26px 28px" }}>
              <li style={{ padding: "10px 0" }}><strong style={{ color: "var(--maroon)" }}>1. Visit &amp; Discuss</strong><br />Tour the garden and share your vision, dates and guest count.</li>
              <li style={{ padding: "10px 0" }}><strong style={{ color: "var(--maroon)" }}>2. Choose Your Package</strong><br />Pick décor themes and a catering menu that fits your taste and budget.</li>
              <li style={{ padding: "10px 0" }}><strong style={{ color: "var(--maroon)" }}>3. We Prepare Everything</strong><br />Our team sets up the garden, décor, lighting and kitchen to perfection.</li>
              <li style={{ padding: "10px 0" }}><strong style={{ color: "var(--maroon)" }}>4. You Celebrate</strong><br />Relax and enjoy while we host your family and guests with care.</li>
            </ul>
          </Reveal>
        </div>
      </section>

      <CTA />
    </>
  );
}
