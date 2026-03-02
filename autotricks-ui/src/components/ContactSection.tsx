import React, { FormEvent } from "react";

export const ContactSection: React.FC = () => {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert("Thank you! We will contact you soon.");
  };

  return (
    <section className="section contact-section">
      <div className="container">
        <h2 className="section-title">Contact Us</h2>
        <p className="section-subtitle">
          Reach out for product details, demo requests, or partnership
          opportunities.
        </p>

        <div className="contact-layout">
          <div className="contact-details">
            <h3>Auto Tricks Private Limited</h3>
            <p>
              Plot no: 30, Easwaran Kovil Street, <br />
              Thirumudivakkam, Chennai - 600132, <br />
              Tamil Nadu, India.
            </p>
            <p>
              <strong>Phone:</strong> 044-24782058
              <br />
              <strong>Email:</strong> contactus@autotricks.in
            </p>

            <a
              className="btn btn-outline"
              href="https://maps.app.goo.gl/"
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input id="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input id="phone" type="tel" />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows={4} required />
            </div>
            <button className="btn btn-primary" type="submit">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};