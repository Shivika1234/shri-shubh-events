import Icon from "../components/Icon";
import Link from "next/link";
import Banner from "../components/Banner";
import Reveal from "../components/Reveal";
import CTA from "../components/CTA";
import { images, decorThemes } from "../_data/site";

export const metadata = {
  title: "Decorations · Shri Shubh Events & Catering",
  description:
    "Explore our wedding and event decoration themes — royal stages, floral mandaps, fairy-light evenings and elegant garden setups.",
};

const extras = [
  { icon: "arch", title: "Stage & Mandap", text: "Grand, handcrafted stages and sacred mandaps tailored to your ceremony." },
  { icon: "flower", title: "Floral Arrangements", text: "Fresh and artificial flowers in colours that match your theme." },
  { icon: "door", title: "Entry & Walkways", text: "Welcoming gates, draped pathways and photo corners for grand entrances." },
  { icon: "chair", title: "Table & Lounge Décor", text: "Styled dining tables, centrepieces and cosy lounge seating." },
  { icon: "bulb", title: "Lighting Design", text: "Chandeliers, fairy lights and façade illumination for a magical glow." },
  { icon: "camera", title: "Selfie & Photo Booths", text: "Instagram-worthy backdrops your guests will love." },
];

export default function Decorations() {
  return (
    <>
      <Banner title="Decorations" crumb="Decorations" image={images.flowers} />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Décor Themes</span>
            <h2>Settings Styled to Steal Hearts</h2>
            <div className="ornament"><span>✦</span></div>
            <p>
              Every theme is fully customisable to your colours, culture and
              dreams. Here are some of our most-loved setups.
            </p>
          </div>
          <div className="tiles">
            {decorThemes.map((d, i) => (
              <Reveal
                key={d.name}
                className={`tile ${d.slug ? "clickable" : ""}`}
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                {d.slug && <span className="tile-badge">Explore ✦</span>}
                <img src={d.img} alt={d.name} loading="lazy" />
                <div className="cap">
                  <h4>{d.name}</h4>
                  <p>{d.desc}</p>
                  {d.slug && <span className="tile-cta">View Theme →</span>}
                </div>
                {d.slug && (
                  <Link
                    href={`/decorations/${d.slug}`}
                    className="tile-link"
                    aria-label={`View ${d.name} theme`}
                  />
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream2">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What We Decorate</span>
            <h2>Down to the Last Detail</h2>
            <div className="ornament"><span>✦</span></div>
          </div>
          <div className="grid grid-3">
            {extras.map((e, i) => (
              <Reveal key={e.title} className="card" style={{ transitionDelay: `${i * 50}ms` }}>
                <div className="icon"><Icon name={e.icon} /></div>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
              </Reveal>
            ))}
          </div>
          <p className="note">
            ✦ Have a Pinterest board or a theme in mind? Bring it along — we'll
            recreate it beautifully. ✦
          </p>
        </div>
      </section>

      <CTA
        title="See the Décor in Person"
        text="Photos are lovely, but nothing compares to walking through the garden. Book a visit and let us show you what's possible."
      />
    </>
  );
}
