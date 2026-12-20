import Banner from "../components/Banner";
import CTA from "../components/CTA";
import MenuColumns from "../components/MenuColumns";
import { images, menuSubzi, menuCorners, menuSweets } from "../_data/site";

export const metadata = {
  title: "Menu & Pricing · Shri Shubh Events & Catering",
  description:
    "Pure-vegetarian catering packages and full menu — subzi corner, chaat & snack corners, breakfast, breads, Dal Baati specials, beverages and a full sweets menu, with per-plate pricing.",
};

export default function Menu() {
  return (
    <>
      <Banner title="Menu & Pricing" crumb="Menu & Pricing" image={images.thali} />

      {/* Pricing — tailored to each booking */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Pricing</span>
            <h2>Tailored to Your Celebration</h2>
            <div className="ornament"><span>✦</span></div>
            <p>
              We don't believe in one-size-fits-all packages. Your menu and
              pricing are shaped around the scale of your booking — guest count,
              dishes, live counters and the occasion — so you only pay for what
              makes your day special. Share your plans and we'll prepare a
              customised quote.
            </p>
          </div>
          <div style={{ textAlign: "center" }}>
            <a href="/contact" className="btn btn-gold">Request a Quote</a>
          </div>
          <p className="note">
            ✦ Pure-vegetarian only · Jain &amp; fully customised menus available on request. ✦
          </p>
        </div>
      </section>

      {/* Subzi Corner */}
      <section className="section bg-cream2">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Subzi Corner</span>
            <h2>A Vegetable for Every Taste</h2>
            <div className="ornament"><span>✦</span></div>
            <p>A wide spread of paneer, aloo and seasonal vegetables with dals and raita — all pure-vegetarian.</p>
          </div>
          <MenuColumns sections={menuSubzi} />
        </div>
      </section>

      {/* Chaat, Corners & Specials */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">More From Our Kitchen</span>
            <h2>Chaat, Corners &amp; Specials</h2>
            <div className="ornament"><span>✦</span></div>
            <p>Live chaat and snack counters, breakfast favourites, fresh breads and our signature Dal Baati — all pure-vegetarian.</p>
          </div>
          <MenuColumns sections={menuCorners} />
        </div>
      </section>

      {/* Sweets */}
      <section className="section bg-cream2">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Sweets &amp; Desserts</span>
            <h2>A Sweet Ending to Every Feast</h2>
            <div className="ornament"><span>✦</span></div>
            <p>Freshly prepared halwas, laddus, barfis and classic milk sweets — all pure-vegetarian.</p>
          </div>
          <MenuColumns sections={menuSweets} />
        </div>
      </section>

      <CTA
        title="Book a Complimentary Tasting"
        text="The best way to choose your menu is to taste it. Get in touch to arrange a tasting session with our chefs."
      />
    </>
  );
}
