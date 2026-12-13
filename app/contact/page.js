import Icon from "../components/Icon";
import Banner from "../components/Banner";
import Reveal from "../components/Reveal";
import EnquiryForm from "./EnquiryForm";
import { site, images } from "../_data/site";

export const metadata = {
  title: "Contact & Booking · Shri Shubh Events & Catering",
  description:
    "Call, WhatsApp or visit Shri Shubh Events & Catering and our Kusum Devi Marriage Garden to book your wedding or celebration.",
};

export default function Contact() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    site.mapQuery + " " + site.address
  )}&output=embed`;

  return (
    <>
      <Banner title="Contact & Booking" crumb="Contact" image={images.table} />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Let's Talk</span>
            <h2>Book Your Celebration With Us</h2>
            <div className="ornament"><span>✦</span></div>
            <p>
              Reach out to check availability, get a quote or schedule a visit.
              We'd love to be part of your special day.
            </p>
          </div>

          <div className="contact-grid">
            <Reveal>
              <ul className="info-list">
                <li>
                  <span className="ic"><Icon name="phone" /></span>
                  <span>
                    <strong>Call Us</strong>
                    <span>
                      <a href={`tel:${site.phonePrimary.replace(/\s/g, "")}`}>{site.phonePrimary}</a>
                      {"  ·  "}
                      <a href={`tel:${site.phoneSecondary.replace(/\s/g, "")}`}>{site.phoneSecondary}</a>
                    </span>
                  </span>
                </li>
                <li>
                  <span className="ic"><Icon name="chat" /></span>
                  <span>
                    <strong>WhatsApp</strong>
                    <span><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">Chat with us instantly</a></span>
                  </span>
                </li>
                <li>
                  <span className="ic"><Icon name="mail" /></span>
                  <span>
                    <strong>Email</strong>
                    <span><a href={`mailto:${site.email}`}>{site.email}</a></span>
                  </span>
                </li>
                <li>
                  <span className="ic"><Icon name="pin" /></span>
                  <span>
                    <strong>Visit the Garden</strong>
                    <span>{site.address}</span>
                  </span>
                </li>
                <li>
                  <span className="ic"><Icon name="clock" /></span>
                  <span>
                    <strong>Timings</strong>
                    <span>{site.hours}</span>
                  </span>
                </li>
              </ul>

              <div className="map-wrap">
                <iframe
                  src={mapSrc}
                  title="Location map"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>

            <Reveal>
              <EnquiryForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
