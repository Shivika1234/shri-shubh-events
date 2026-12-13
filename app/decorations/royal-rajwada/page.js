import Icon from "../../components/Icon";
import Link from "next/link";
import Banner from "../../components/Banner";
import Reveal from "../../components/Reveal";
import CTA from "../../components/CTA";
import { rajwada } from "../../_data/site";

export const metadata = {
  title: "Royal Rajwada Theme · Shri Shubh Events & Catering",
  description:
    "The complete Royal Rajwada wedding theme — palace welcome gate, jharokha stage, temple-style mandap, royal baraat, Rajasthani royal cuisine and live salad & sweet counters. Explained in full detail.",
};

export default function RoyalRajwada() {
  return (
    <>
      <Banner title="Royal Rajwada" crumb="Decorations · Royal Rajwada" image={rajwada.hero} />

      {/* Intro */}
      <section className="section">
        <div className="container split">
          <Reveal className="split-media">
            <img src={rajwada.intro} alt="Grand Rajwada royal wedding darbar stage" />
            <span className="frame" />
          </Reveal>
          <Reveal className="split-body">
            <span className="eyebrow">Signature Theme</span>
            <h2>{rajwada.tagline}</h2>
            <p>{rajwada.intro1}</p>
            <p>{rajwada.intro2}</p>
            <Link href="/contact" className="btn btn-gold">Book This Theme</Link>
          </Reveal>
        </div>
      </section>

      {/* Colour palette */}
      <section className="section bg-cream2" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The Royal Palette</span>
            <h2>Jewel Tones &amp; Gold</h2>
            <div className="ornament"><span>✦</span></div>
            <p>Rich Rajputana colours tied together with gold — the signature of every Rajwada setting.</p>
          </div>
          <div className="palette">
            {rajwada.palette.map((c) => (
              <Reveal key={c.name} className="swatch">
                <div className="chip" style={{ background: c.hex }} />
                <span>{c.name}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed walkthrough sections (alternating) */}
      {rajwada.sections.map((s, i) => {
        const media = (
          <Reveal className="split-media">
            <img src={s.img} alt={s.title} loading="lazy" />
            <span className="frame" />
          </Reveal>
        );
        const body = (
          <Reveal className="split-body">
            <span className="step-tag">{s.eyebrow}</span>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
            <ul className="checklist">
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Reveal>
        );
        return (
          <section key={s.title} className={`section ${i % 2 ? "bg-cream2" : ""}`}>
            <div className={`container split ${i % 2 ? "flip" : ""}`}>
              {media}
              {body}
            </div>
          </section>
        );
      })}

      {/* Signature details grid */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">In Every Detail</span>
            <h2>Signature Rajwada Touches</h2>
            <div className="ornament"><span>✦</span></div>
          </div>
          <div className="grid grid-4">
            {rajwada.details.map((d, i) => (
              <Reveal key={d.title} className="card occ" style={{ transitionDelay: `${i * 40}ms`, padding: "26px 18px" }}>
                <div className="emoji"><Icon name={d.icon} /></div>
                <h3 style={{ fontSize: "1.05rem", marginTop: ".6rem" }}>{d.title}</h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section bg-cream2">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Gallery</span>
            <h2>The Rajwada Experience</h2>
            <div className="ornament"><span>✦</span></div>
            <p>A glimpse of the royal world we create for your celebration.</p>
          </div>
          <div className="tiles">
            {rajwada.gallery.map((g, i) => (
              <Reveal key={g.label} className="tile" style={{ transitionDelay: `${(i % 3) * 60}ms` }}>
                <img src={g.img} alt={g.label} loading="lazy" />
                <div className="cap">
                  <h4>{g.label}</h4>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Included in This Theme</span>
            <h2>Everything for a Royal Affair</h2>
            <div className="ornament"><span>✦</span></div>
          </div>
          <div className="card" style={{ maxWidth: 860, margin: "0 auto" }}>
            <ul style={{ listStyle: "none", columns: 2, columnGap: 32 }}>
              {rajwada.includes.map((item) => (
                <li
                  key={item}
                  style={{
                    position: "relative",
                    padding: ".5rem 0 .5rem 1.6rem",
                    breakInside: "avoid",
                    color: "var(--ink-soft)",
                  }}
                >
                  <span style={{ position: "absolute", left: 0, color: "var(--gold)" }}>✦</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <p className="note">
            ✦ Every Rajwada setup is fully customised to your venue, colours, guest count and budget. ✦
          </p>
          <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
            <Link href="/decorations" className="btn btn-maroon">← Back to All Decorations</Link>
          </div>
        </div>
      </section>

      <CTA
        title="Bring the Royal Rajwada to Your Wedding"
        text="Visit us to see props, drapes, thrones and menu samples in person — and let's design your royal celebration together."
      />
    </>
  );
}
