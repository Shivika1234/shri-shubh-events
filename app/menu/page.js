import Banner from "../components/Banner";
import Reveal from "../components/Reveal";
import CTA from "../components/CTA";
import { images, menuPackages, menuSections } from "../_data/site";

export const metadata = {
  title: "Menu & Pricing · Shri Shubh Events & Catering",
  description:
    "Pure-vegetarian catering packages and full menu — starters, live counters, main course, breads, rice and desserts, with per-plate pricing.",
};

export default function Menu() {
  return (
    <>
      <Banner title="Menu & Pricing" crumb="Menu & Pricing" image={images.thali} />

      {/* Packages */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Catering Packages</span>
            <h2>Feasts for Every Budget</h2>
            <div className="ornament"><span>✦</span></div>
            <p>
              Pure-vegetarian packages priced per plate. Every package is fully
              customisable — mix, match and add live counters to suit your event.
            </p>
          </div>
          <div className="pkg-grid">
            {menuPackages.map((p, i) => (
              <Reveal key={p.name} className={`pkg ${p.popular ? "popular" : ""}`} style={{ transitionDelay: `${i * 70}ms` }}>
                <div className="pkg-head">
                  {p.popular && <div className="ribbon">Popular</div>}
                  <h3>{p.name}</h3>
                  <div className="price">{p.price}</div>
                  <div className="per">{p.per}</div>
                </div>
                <div className="pkg-body">
                  <ul>
                    {p.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="pkg-foot">
                  <a href="/contact" className={`btn ${p.popular ? "btn-gold" : "btn-maroon"}`}>Enquire Now</a>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="note">
            ✦ Prices are indicative and may vary with guest count, menu choices
            and season. Jain &amp; customised menus available on request. ✦
          </p>
        </div>
      </section>

      {/* Full menu */}
      <section className="section bg-cream2">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our Full Menu</span>
            <h2>A Taste of What We Serve</h2>
            <div className="ornament"><span>✦</span></div>
            <p>A selection from our kitchen — the final menu is curated with you.</p>
          </div>
          <div className="menu-cols">
            {menuSections.map((sec) => (
              <div key={sec.title} className="menu-block">
                <h3>{sec.title}</h3>
                <ul>
                  {sec.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Book a Complimentary Tasting"
        text="The best way to choose your menu is to taste it. Get in touch to arrange a tasting session with our chefs."
      />
    </>
  );
}
