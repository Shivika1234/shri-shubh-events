import Icon from "../components/Icon";
import Banner from "../components/Banner";
import Reveal from "../components/Reveal";
import CTA from "../components/CTA";
import { site, images, stats } from "../_data/site";

export const metadata = {
  title: "About Us · Shri Shubh Events & Catering",
  description:
    "The story behind Shri Shubh Events & Catering and our Kusum Devi Marriage Garden — a family dedicated to hosting unforgettable celebrations.",
};

const values = [
  { icon: "heart", title: "Heartfelt Hospitality", text: "We treat every guest like family, with warmth that makes your celebration truly ours too." },
  { icon: "crown", title: "Uncompromised Quality", text: "From fresh ingredients to flawless décor, we never cut corners on what makes your day special." },
  { icon: "clock", title: "On-Time, Every Time", text: "Years of experience mean smooth, punctual execution so your event flows without a worry." },
  { icon: "people", title: "One Trusted Team", text: "A single dedicated team for garden, décor, lighting and food — simple, reliable, stress-free." },
];

export default function About() {
  return (
    <>
      <Banner title="About Us" crumb="About Us" image={images.reception} />

      <section className="section">
        <div className="container split">
          <Reveal className="split-media">
            <img src={images.tradition} alt="A traditional Indian wedding celebration" />
            <span className="frame" />
          </Reveal>
          <Reveal className="split-body">
            <span className="eyebrow">Our Story</span>
            <h2>A Family Tradition of Hosting Joy</h2>
            <p>
              <strong>Shri Shubh Events &amp; Catering</strong> began with a simple
              belief — that every family deserves a celebration that feels grand,
              graceful and completely cared for. What started as a passionate
              vegetarian kitchen has grown into one of the region's most loved
              names for weddings and special occasions.
            </p>
            <p>
              Today we bring a complete experience — multi-cuisine vegetarian
              catering, stunning decoration, warm lighting and full event hosting —
              to <strong>any marriage garden or venue</strong> you choose. And for
              families who need a setting, we also run our own{" "}
              <strong>Kusum Devi Marriage Garden</strong>, a beautiful venue for
              celebrations of every size.
            </p>
            <p>
              Today, we are proud to have hosted over a thousand happy events, and
              every single one reminds us why we do what we do: to turn your most
              precious moments into memories that last forever.
            </p>
          </Reveal>
        </div>
      </section>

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

      <section className="section bg-cream2">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why Families Choose Us</span>
            <h2>The Values We Celebrate With</h2>
            <div className="ornament"><span>✦</span></div>
          </div>
          <div className="grid grid-4">
            {values.map((v, i) => (
              <Reveal key={v.title} className="card occ" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="emoji"><Icon name={v.icon} /></div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal className="split-body">
            <span className="eyebrow">Our Promise</span>
            <h2>You Celebrate. We'll Handle the Rest.</h2>
            <p>
              Planning a big event can be overwhelming. That's why we take care of
              everything — the venue, the look, the lights and the feast — so you
              and your loved ones can simply be present and enjoy.
            </p>
            <p>
              Come visit us, walk through the garden, taste the food, and imagine
              your celebration here. We would be honoured to be a part of your
              special day.
            </p>
            <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.3rem", color: "var(--maroon)" }}>
              — With warmth, the {site.name} Family
            </p>
          </Reveal>
          <Reveal className="split-media">
            <img src={images.lights} alt="Evening lighting at the venue" />
            <span className="frame" />
          </Reveal>
        </div>
      </section>

      <CTA />
    </>
  );
}
