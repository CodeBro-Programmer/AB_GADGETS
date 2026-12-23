import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  User,
  MessageCircle,
  AtSign,
  MessageSquare,
  HelpCircle,
} from "lucide-react";

import site from "../data/site";
import LocationMap from "../components/LocationMap";
import SEO from "../components/SEO";

export default function Contact() {
  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [error, setError] = useState("");

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    site.address
  )}`;

  const updateContact = (e) => {
    const { name, value } = e.target;

    setContact((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let whatsappNumber = String(site.whatsapp || "").replace(/\D/g, "");

    if (whatsappNumber.startsWith("2340")) {
      whatsappNumber = `234${whatsappNumber.slice(4)}`;
    } else if (whatsappNumber.startsWith("0")) {
      whatsappNumber = `234${whatsappNumber.slice(1)}`;
    }

    if (!whatsappNumber) {
      setError("The store's WhatsApp number has not been configured yet.");
      return;
    }

    const message = `
Hello ${site.name}! 

I would like to make an enquiry.

CONTACT DETAILS
Name: ${contact.name}
Email: ${contact.email}
Phone: ${contact.phone || "Not provided"}

ENQUIRY SUBJECT
${contact.subject}

MESSAGE
${contact.message}

I look forward to hearing from your team. Thank you!
    `.trim();

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="page-shell">
      <SEO
        title="Contact AB_Gadgets | Eliozu, Port Harcourt"
        path="/contact"
        description="Get in touch with AB_Gadgets for general enquiries, product information and customer support. Visit us at No. 10 Farm Road, Eliozu, Port Harcourt."
      />

      {/* PAGE HERO */}
      <section className="page-hero compact-hero">
        <span className="section-kicker">/// WE'RE HERE TO HELP</span>

        <h1>
          Let's talk <em>tech.</em>
        </h1>

        <p>
          Have a question, need more information or want to get in touch?
          Send us a message. We'd be happy to hear from you.
        </p>
      </section>

      {/* GENERAL CONTACT FORM */}
      <section className="page-content order-section">
        <div className="order-heading">
          <span className="section-kicker">/// GET IN TOUCH</span>

          <h2>
            Send us a <em>message.</em>
          </h2>

          <p>
            Whether you have a question, need assistance or simply want
            to make an enquiry, fill in the form below and our team will
            get back to you.
          </p>
        </div>

        <form
          className="whatsapp-order-form"
          onSubmit={handleSubmit}
        >
          <div className="order-form-top">
            <div className="order-form-icon">
              <MessageCircle size={23} />
            </div>

            <div>
              <h3>Contact our team</h3>
              <p>We'd love to hear from you.</p>
            </div>
          </div>

          <div className="order-form-grid">
            {/* FULL NAME */}
            <div className="form-group">
              <label htmlFor="contact-name">Full name *</label>

              <div className="form-input-wrap">
                <User size={17} />

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={contact.name}
                  onChange={updateContact}
                  required
                />
              </div>
            </div>

            {/* EMAIL */}
            <div className="form-group">
              <label htmlFor="contact-email">Email address *</label>

              <div className="form-input-wrap">
                <AtSign size={17} />

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={contact.email}
                  onChange={updateContact}
                  required
                />
              </div>
            </div>

            {/* PHONE */}
            <div className="form-group">
              <label htmlFor="contact-phone">
                Phone number (optional)
              </label>

              <div className="form-input-wrap">
                <Phone size={17} />

                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="e.g. 08012345678"
                  value={contact.phone}
                  onChange={updateContact}
                />
              </div>
            </div>

            {/* SUBJECT */}
            <div className="form-group">
              <label htmlFor="contact-subject">Enquiry subject *</label>

              <div className="form-input-wrap">
                <HelpCircle size={17} />

                <select
                  id="contact-subject"
                  name="subject"
                  value={contact.subject}
                  onChange={updateContact}
                  required
                >
                  <option value="" disabled>
                    Select an enquiry subject
                  </option>

                  <option value="General enquiry">
                    General enquiry
                  </option>

                  <option value="Product information">
                    Product information
                  </option>

                  <option value="Product availability">
                    Product availability
                  </option>

                  <option value="Customer support">
                    Customer support
                  </option>

                  <option value="Delivery enquiry">
                    Delivery enquiry
                  </option>

                  <option value="Feedback or suggestion">
                    Feedback or suggestion
                  </option>

                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>
            </div>

            {/* MESSAGE */}
            <div className="form-group full-width">
              <label htmlFor="contact-message">Your message *</label>

              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="How can we help you? Write your message here..."
                value={contact.message}
                onChange={updateContact}
                required
              />
            </div>
          </div>

          {error && (
            <p className="contact-form-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="button whatsapp-order-button"
          >
            <MessageCircle size={18} />
            Send enquiry via WhatsApp
            <ArrowUpRight size={17} />
          </button>

          <p className="order-note">
            Your message will be sent directly to our WhatsApp.
            Our team will respond as soon as possible.
          </p>
        </form>
      </section>

      {/* CONTACT INFORMATION AND MAP */}
      <section className="page-content contact-layout">
        <div className="contact-info">
          <span className="section-kicker">VISIT OR REACH US</span>

          <h2>Come say hello.</h2>

          <div className="contact-line">
            <MapPin />

            <div>
              <strong>Store address</strong>
              <p>{site.address}</p>
            </div>
          </div>

          <div className="contact-line">
            <Phone />

            <div>
              <strong>Phone / WhatsApp</strong>
              <p>
                {site.phone || site.whatsapp || "Store number to be announced"}
              </p>
            </div>
          </div>

          <div className="contact-line">
            <Mail />

            <div>
              <strong>Email</strong>
              <p>{site.email || "Email address to be announced"}</p>
            </div>
          </div>

          <div className="contact-line">
            <Clock />

            <div>
              <strong>Opening hours</strong>
              <p>Opening hours to be confirmed.</p>
            </div>
          </div>

          <a
            className="button"
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
          >
            Get directions <ArrowUpRight size={16} />
          </a>
        </div>

        <LocationMap />
      </section>
    </main>
  );
}
