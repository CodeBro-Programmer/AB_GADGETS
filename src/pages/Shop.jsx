import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useParams } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import SEO from "../components/SEO";
export default function Shop() {
  const { category } = useParams();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(
    category ? decodeURIComponent(category) : "All",
  );
  useEffect(() => {
    setActive(category ? decodeURIComponent(category) : "All");
  }, [category]);
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const visible = useMemo(
    () =>
      products.filter(
        (p) =>
          (active === "All" ||
            p.category.toLowerCase() === active.toLowerCase()) &&
          `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [active, query],
  );
  return (
    <main className="page-shell">
      <SEO
        title="Shop Smartphones, Accessories & Gadgets"
        path="/shop"
        description="Browse smartphones, phone accessories, audio devices, wearables and quality gadgets at AB_Gadgets in Port Harcourt, Nigeria."
      />
      <section className="page-hero shop-hero">
        <span className="section-kicker">/// THE AB_GADGETS COLLECTION</span>
        <h1>
          Find your next
          <br />
          <em>favourite.</em>
        </h1>
        <p>
          Explore smartphones, audio, wearables and everyday tech essentials.
        </p>
        <div className="page-hero-art shop-art" />
      </section>
      <section className="page-content">
        <div className="shop-toolbar">
          <div className="category-filters">
            {categories.map((c) => (
              <button
                key={c}
                className={active === c ? "filter-chip active" : "filter-chip"}
                onClick={() => setActive(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="search-field">
            <Search size={17} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
            />
          </label>
        </div>
        <div className="shop-results">
          <span>{visible.length} products</span>
          <span>Curated for quality</span>
        </div>
        {visible.length ? (
          <div className="products-grid shop-products">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No products found</h2>
            <p>Try another search or category.</p>
            <button
              className="button"
              onClick={() => {
                setQuery("");
                setActive("All");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
        <p className="inventory-note">
          Catalogue items are sample content. Update{" "}
          <code>src/data/products.js</code> with current stock and prices.
        </p>
      </section>
    </main>
  );
}
