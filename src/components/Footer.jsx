import {
  ArrowUpRight,
  Instagram,
  Facebook,
  MessageCircle,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import site from "../data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <Link className="brand footer-brand" to="/">
            <img
              className="brand-logo footer-logo"
              src="/images/ab-gadgets-logo.jpg"
              alt="AB_Gadgets"
            />
          </Link>
          <p>{site.tagline}</p>
        </div>

        <div>
          <h4>Explore</h4>
          <Link to="/shop">Shop gadgets</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h4>Visit our store</h4>
          <p>
            <MapPin size={15} /> {site.address}
          </p>
          <a
            target="_blank"
            rel="noreferrer"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`}
          >
            Get directions <ArrowUpRight size={14} />
          </a>
        </div>

        <div>
          <h4>Stay connected</h4>
          <p>Have a question? We'd love to help.</p>

          <div className="socials">
            <a href={site.instagram || "#"} aria-label="Instagram">
              <Instagram />
            </a>

            <a href={site.facebook || "#"} aria-label="Facebook">
              <Facebook />
            </a>

            <a
              href={site.whatsapp ? `https://wa.me/${site.whatsapp}` : "#"}
              aria-label="WhatsApp"
            >
              <MessageCircle />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} AB_Gadgets. All rights reserved.
        </span>

        <span>Nothing but quality over here.</span>

        <span className="developer-credit">
          Designed & Developed by{" "}
          <a
            href="https://codebro-programmer-portfolio.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CodeBro Digital <ArrowUpRight size={12} />
          </a>
        </span>
      </div>
    </footer>
  );
}