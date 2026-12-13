import Link from "next/link";
import { site } from "../_data/site";
import Reveal from "./Reveal";

// Gold-on-maroon call-to-action band used at the bottom of most pages.
export default function CTA({
  title = "Let's Plan Your Dream Celebration",
  text = "Visit our garden, taste our menu and see the décor in person. We'll host your celebration with warmth and grandeur.",
}) {
  return (
    <section className="section cta">
      <div className="container">
        <Reveal>
          <div className="ornament"><span>✦</span></div>
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="hero-cta">
            <Link href="/contact" className="btn btn-gold">Book a Visit</Link>
            <a href={`tel:${site.phonePrimary.replace(/\s/g, "")}`} className="btn btn-outline">
              Call {site.phonePrimary}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
