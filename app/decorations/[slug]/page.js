import Icon from "../../components/Icon";
import Link from "next/link";
import { notFound } from "next/navigation";
import Banner from "../../components/Banner";
import Reveal from "../../components/Reveal";
import CTA from "../../components/CTA";
import { themes } from "../../_data/site";

// Pre-build a page for every theme slug (Royal Rajwada has its own route).
export function generateStaticParams() {
  return Object.keys(themes).map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const t = themes[params.slug];
  if (!t) return {};
  return {
    title: `${t.name} Theme · Shri Shubh Events & Catering`,
    description: `${t.tagline} — the complete ${t.name} décor theme, explained in full: stage, entrance, seating, lighting and pure-vegetarian catering.`,
  };
}

export default function ThemePage({ params }) {
  const t = themes[params.slug];
  if (!t) notFound();

  return (
    <>
      <Banner
        title={t.name}
        crumb={`Decorations · ${t.name}`}
        image={t.hero}
      />

      {/* Intro */}
      <section className="section">
        <div className="container split">
          <Reveal className="split-media">
            <img src={t.intro} alt={`${t.name} décor theme`} />
            <span className="frame" />
          </Reveal>
          <Reveal className="split-body">
            <span className="eyebrow">{t.eyebrow}</span>
            <h2>{t.tagline}</h2>
            <p>{t.intro1}</p>
            <p>{t.intro2}</p>
            <Link href="/contact" className="btn btn-gold">Book This Theme</Link>
          </Reveal>
        </div>
      </section>

      {/* Colour palette */}
      <section className="section bg-cream2" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The Palette</span>
            <h2>Colours That Set the Mood</h2>
            <div className="ornament"><span>✦</span></div>
            <p>Every shade is fully customisable to your taste — this is our signature palette for the theme.</p>
          </div>
          <div className="palette">
            {t.palette.map((c) => (
              <Reveal key={c.name} className="swatch">
                <div className="chip" style={{ background: c.hex }} />
                <span>{c.name}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed walkthrough sections (alternating) */}
      {t.sections.map((s, i) => (
        <section key={s.title} className={`section ${i % 2 ? "bg-cream2" : ""}`}>
          <div className={`container split ${i % 2 ? "flip" : ""}`}>
            <Reveal className="split-media">
              <img src={s.img} alt={s.title} loading="lazy" />
              <span className="frame" />
            </Reveal>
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
          </div>
        </section>
      ))}

      {/* Signature details grid */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">In Every Detail</span>
            <h2>Signature {t.name} Touches</h2>
            <div className="ornament"><span>✦</span></div>
          </div>
          <div className="grid grid-3">
            {t.details.map((d, i) => (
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
            <h2>A Glimpse of the Theme</h2>
            <div className="ornament"><span>✦</span></div>
          </div>
          <div className="tiles">
            {t.gallery.map((g, i) => (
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
            <h2>Everything This Theme Covers</h2>
            <div className="ornament"><span>✦</span></div>
          </div>
          <div className="card" style={{ maxWidth: 860, margin: "0 auto" }}>
            <ul style={{ listStyle: "none", columns: 2, columnGap: 32 }}>
              {t.includes.map((item) => (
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
            ✦ Every setup is fully customised to your venue, colours, guest count and budget. ✦
          </p>
          <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
            <Link href="/decorations" className="btn btn-maroon">← Back to All Decorations</Link>
          </div>
        </div>
      </section>

      <CTA title={t.ctaTitle} text={t.ctaText} />
    </>
  );
}
