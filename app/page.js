import Icon from "./components/Icon";
import Link from "next/link";
import Reveal from "./components/Reveal";
import CTA from "./components/CTA";
import {
  site,
  images,
  occasions,
  services,
  decorThemes,
  testimonials,
  stats,
} from "./_data/site";

export default function Home() {
  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: `url(${images.heroA})` }} />
        <div className="hero-content">
          <span className="eyebrow">{site.established}</span>
          <h1>
            Shri Shubh Events &amp; Catering
            <span className="script">Kusum Devi Marriage Garden</span>
          </h1>
          <p className="hero-sub">{site.shortIntro}</p>
          <div className="hero-cta">
            <Link href="/contact" className="btn btn-gold">Book Your Date</Link>
            <Link href="/menu" className="btn btn-outline">View Menu &amp; Pricing</Link>
          </div>
        </div>
        <div className="hero-scroll">Scroll ✦</div>
      </section>

      {/* ---------------- INTRO / WELCOME ---------------- */}
      <section className="section">
        <div className="container split">
          <Reveal className="split-media">
            <img src={images.mandap} alt="Beautifully decorated wedding mandap" />
            <span className="frame" />
          </Reveal>
          <Reveal className="split-body">
            <span className="eyebrow">Welcome to Our Family</span>
            <h2>Complete Events &amp; Catering, Done Beautifully</h2>
            <p>
              For over a decade, <strong>Shri Shubh Events &amp; Catering</strong>{" "}
              has been crafting unforgettable celebrations — from grand weddings
              and receptions to birthdays and anniversaries. Our expert chefs
              serve the finest multi-cuisine vegetarian food, cooked fresh and
              plated with heartfelt care.
            </p>
            <p>
              Best of all, we bring our catering and décor to{" "}
              <strong>any marriage garden, banquet hall or venue</strong> of your
              choice. And if you're still looking for the perfect setting, our own{" "}
              <strong>Kusum Devi Marriage Garden</strong> is always ready to host.
            </p>
            <Link href="/about" className="btn btn-maroon">Our Story</Link>
          </Reveal>
        </div>
      </section>

      {/* ---------------- OCCASIONS ---------------- */}
      <section className="section bg-cream2">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Occasions We Host</span>
            <h2>Every Moment Deserves Grandeur</h2>
            <div className="ornament"><span>✦</span></div>
            <p>Whatever the celebration, we craft it with elegance and care.</p>
          </div>
          <div className="grid grid-3">
            {occasions.map((o, i) => (
              <Reveal key={o.title} className="card occ" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="emoji"><Icon name={o.icon} /></div>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- SERVICES PREVIEW ---------------- */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The Complete Package</span>
            <h2>Everything Under One Roof</h2>
            <div className="ornament"><span>✦</span></div>
            <p>Garden, decoration, lighting and catering — beautifully handled by one team.</p>
          </div>
          <div className="grid grid-3">
            {services.slice(0, 3).map((s, i) => (
              <Reveal key={s.title} className="card clickable" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="icon"><Icon name={s.icon} /></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="card-cta">Learn More →</span>
                <Link href={s.href || "/services"} className="card-link" aria-label={`Learn more about ${s.title}`} />
              </Reveal>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2.4rem" }}>
            <Link href="/services" className="btn btn-gold">Explore All Services</Link>
          </div>
        </div>
      </section>

      {/* ---------------- STATS ---------------- */}
      <section className="section bg-maroon">
        <div className="container">
          <div className="stats">
            {stats.map((s) => (
              <Reveal key={s.label}>
                <div className="num">{s.num}</div>
                <div className="lbl">{s.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- DECOR PREVIEW ---------------- */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Décor Themes</span>
            <h2>Settings Styled to Perfection</h2>
            <div className="ornament"><span>✦</span></div>
            <p>A glimpse of the themes we bring to life. See more in our gallery.</p>
          </div>
          <div className="tiles">
            {decorThemes.slice(0, 6).map((d, i) => (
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
          <div style={{ textAlign: "center", marginTop: "2.4rem" }}>
            <Link href="/decorations" className="btn btn-maroon">See All Decorations</Link>
          </div>
        </div>
      </section>

      {/* ---------------- CATERING TEASER ---------------- */}
      <section className="section bg-cream2">
        <div className="container split">
          <Reveal className="split-body">
            <span className="eyebrow">Shri Shubh Events &amp; Catering</span>
            <h2>A Feast to Remember</h2>
            <p>
              Our pure-vegetarian kitchen serves multi-cuisine delights — from
              authentic Indian thalis and live chaat counters to Chinese,
              continental and a dazzling array of desserts.
            </p>
            <p>
              Choose from our thoughtfully curated packages, or let us tailor a
              menu to your taste and budget. Every plate is prepared fresh and
              served warm.
            </p>
            <Link href="/menu" className="btn btn-gold">View Menu &amp; Pricing</Link>
          </Reveal>
          <Reveal className="split-media">
            <img src={images.foodSpread} alt="Lavish catering food spread" />
            <span className="frame" />
          </Reveal>
        </div>
      </section>

      {/* ---------------- TESTIMONIALS ---------------- */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Happy Families</span>
            <h2>Loved by the Families We've Served</h2>
            <div className="ornament"><span>✦</span></div>
          </div>
          <div className="grid grid-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} className="quote-card" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="stars">★★★★★</div>
                <p>{t.quote}</p>
                <div className="who">{t.name}</div>
                <div className="ev">{t.event}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
