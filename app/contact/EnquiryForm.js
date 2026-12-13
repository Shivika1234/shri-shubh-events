"use client";

import { useState } from "react";
import { site } from "../_data/site";

// Builds a pre-filled WhatsApp message from the form so enquiries reach the
// owner instantly — no server or database required.
export default function EnquiryForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    event: "Wedding",
    date: "",
    guests: "",
    message: "",
  });

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const text =
      `*New Enquiry — Shri Shubh Events & Catering*%0A%0A` +
      `Name: ${form.name}%0A` +
      `Phone: ${form.phone}%0A` +
      `Occasion: ${form.event}%0A` +
      `Preferred Date: ${form.date || "Not sure"}%0A` +
      `Guests: ${form.guests || "Not sure"}%0A` +
      `Message: ${form.message || "-"}`;
    window.open(`https://wa.me/${site.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <form className="form" onSubmit={submit}>
      <label htmlFor="name">Your Name *</label>
      <input id="name" name="name" required value={form.name} onChange={update} placeholder="e.g. Ramesh Sharma" />

      <label htmlFor="phone">Phone Number *</label>
      <input id="phone" name="phone" required type="tel" value={form.phone} onChange={update} placeholder="e.g. 98XXX XXXXX" />

      <label htmlFor="event">Occasion</label>
      <select id="event" name="event" value={form.event} onChange={update}>
        <option>Wedding</option>
        <option>Reception</option>
        <option>Birthday Party</option>
        <option>Anniversary</option>
        <option>Farewell / Reunion</option>
        <option>Ceremony / Pooja</option>
        <option>Other</option>
      </select>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
        <div>
          <label htmlFor="date">Preferred Date</label>
          <input id="date" name="date" type="date" value={form.date} onChange={update} />
        </div>
        <div>
          <label htmlFor="guests">Approx. Guests</label>
          <input id="guests" name="guests" type="number" min="1" value={form.guests} onChange={update} placeholder="e.g. 300" />
        </div>
      </div>

      <label htmlFor="message">Message</label>
      <textarea id="message" name="message" rows="4" value={form.message} onChange={update} placeholder="Tell us a little about your celebration..." />

      <button type="submit" className="btn btn-gold">Send Enquiry on WhatsApp</button>
      <p style={{ textAlign: "center", fontSize: ".82rem", color: "var(--ink-soft)", marginTop: "10px" }}>
        You can also call us directly — we're always happy to help.
      </p>
    </form>
  );
}
