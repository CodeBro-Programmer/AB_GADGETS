import { ShieldCheck, Gem, Headphones, Zap } from "lucide-react";
import site from "../data/site";
import SEO from "../components/SEO";
export default function About() {
  return (
    <main className="page-shell">
      <SEO
        title="About AB_Gadgets"
        path="/about"
        description="Learn about AB_Gadgets, a Port Harcourt gadget store focused on quality smartphones, accessories and helpful customer service."
      />
      <section className="page-hero about-hero">
        <span className="section-kicker">/// THE STORY BEHIND THE BRAND</span>
        <h1>
          Technology with
          <br />
          <em>good taste.</em>
        </h1>
        <p>
          Nothing but quality over here. Discover a more considered way to shop
          for the tech you use every day.
        </p>
      </section>
      <section className="page-content about-story">
        <div className="story-image">
          <img
            src="../images/shop-front.jpg"
            alt="Modern retail store interior"
            loading="lazy"
          />
        </div>
        <div className="story-copy">
          <span className="section-kicker">OUR STORY</span>
          <h2>More than a gadget store.</h2>
          <p>
            AB_Gadgets is built around a simple idea: finding the right
            technology should feel exciting, straightforward and dependable.
          </p>
          <p>
            From smartphones to everyday accessories, our goal is to help
            customers discover useful products with quality at the centre of
            every recommendation.
          </p>
          <p>
            Visit us at {site.address} and let us help you find the right fit.
          </p>
          <a className="button" href="/contact">
            Talk to our team ↗
          </a>
        </div>
      </section>
      <section className="page-content values-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">/// WHAT WE STAND FOR</span>
            <h2>
              Quality is in <em>the details.</em>
            </h2>
          </div>
        </div>
        <div className="values-grid">
          <article>
            <Gem />
            <h3>Quality first</h3>
            <p>Thoughtful product selection with quality at the centre.</p>
          </article>
          <article>
            <ShieldCheck />
            <h3>Confidence</h3>
            <p>A shopping experience built around clarity and trust.</p>
          </article>
          <article>
            <Headphones />
            <h3>Helpful support</h3>
            <p>Real assistance when you need help choosing.</p>
          </article>
          <article>
            <Zap />
            <h3>Convenience</h3>
            <p>Making it easier to find the tech that fits your day.</p>
          </article>
        </div>
      </section>
    </main>
  );
}

