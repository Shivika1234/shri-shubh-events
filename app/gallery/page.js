import Banner from "../components/Banner";
import Reveal from "../components/Reveal";
import CTA from "../components/CTA";
import { images, gallery } from "../_data/site";

export const metadata = {
  title: "Gallery · Shri Shubh Events & Catering",
  description:
    "A gallery of weddings, receptions, décor, lighting and catering at Shri Shubh Events & Catering and our Kusum Devi Marriage Garden.",
};

export default function Gallery() {
  return (
    <>
      <Banner title="Gallery" crumb="Gallery" image={images.heroB} />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Moments We've Created</span>
            <h2>A Glimpse of the Magic</h2>
            <div className="ornament"><span>✦</span></div>
            <p>
              Every photo is a celebration we were honoured to host. Yours could
              be the next.
            </p>
          </div>
          <div className="tiles">
            {gallery.map((g, i) => (
              <Reveal key={g.label + i} className="tile" style={{ transitionDelay: `${(i % 6) * 50}ms` }}>
                <img src={g.img} alt={g.label} loading="lazy" />
                <div className="cap">
                  <h4>{g.label}</h4>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Picture Your Celebration Here"
        text="These could be memories from your special day. Visit us and let's start planning."
      />
    </>
  );
}
