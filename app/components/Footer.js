import Icon from "./Icon";
import Link from "next/link";
import { site, navLinks } from "../_data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="f-brand">
            <strong>{site.name}</strong>
            <span className="sub">{site.brandSub}</span>
            <p>{site.shortIntro}</p>
            <p style={{ color: "var(--gold-light)", marginTop: "1rem" }}>
              {site.established}
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Get in Touch</h4>
            <ul>
              <li><span className="f-ic"><Icon name="phone" size={15} /></span> <a href={`tel:${site.phonePrimary.replace(/\s/g, "")}`}>{site.phonePrimary}</a></li>
              <li><span className="f-ic"><Icon name="phone" size={15} /></span> <a href={`tel:${site.phoneSecondary.replace(/\s/g, "")}`}>{site.phoneSecondary}</a></li>
              <li><span className="f-ic"><Icon name="mail" size={15} /></span> <a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><span className="f-ic"><Icon name="pin" size={15} /></span> {site.address}</li>
              <li><span className="f-ic"><Icon name="clock" size={15} /></span> {site.hours}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} {site.name} · {site.venue}. All rights reserved. · Crafted with care for your celebrations.
        </div>
      </div>
    </footer>
  );
}
