import { useEffect, useMemo, useState } from "react";
import { Search, ChevronRight } from "lucide-react";
import { useParams } from "react-router-dom";

import products from "../data/products";
import ProductCard from "../components/ProductCard";
import SEO from "../components/SEO";

// Remove invalid product entries from the catalogue.
const validProducts = Array.isArray(products)
  ? products.filter(
      (product) =>
        product &&
        product.id !== undefined &&
        product.id !== null
    )
  : [];

export default function Shop() {
  const { category } = useParams();

  const [query, setQuery] = useState("");
  const [active, setActive] = useState(
    category ? decodeURIComponent(category) : "All"
  );
  const [activeSubcategory, setActiveSubcategory] = useState("All");

  useEffect(() => {
    setActive(category ? decodeURIComponent(category) : "All");
    setActiveSubcategory("All");
  }, [category]);

  // Get all main categories.
  const categories = useMemo(
    () => [
      "All",
      ...new Set(
        validProducts
          .map((p) => p.category)
          .filter(Boolean)
      ),
    ],
    []
  );

  // Get subcategories for the selected main category.
  const subcategories = useMemo(() => {
    if (active === "All") return [];

    const values = validProducts
      .filter(
        (p) =>
          p.category &&
          p.category.toLowerCase() === active.toLowerCase()
      )
      .map((p) => p.brand || p.subcategory)
      .filter(Boolean);

    return ["All", ...new Set(values)];
  }, [active]);

  // Filter products.
  const visible = useMemo(() => {
    return validProducts.filter((p) => {
      const matchesCategory =
        active === "All" ||
        (p.category &&
          p.category.toLowerCase() === active.toLowerCase());

      const productSubcategory = p.brand || p.subcategory || "";

      const matchesSubcategory =
        activeSubcategory === "All" ||
        productSubcategory.toLowerCase() ===
          activeSubcategory.toLowerCase();

      const searchableText = `
        ${p.name || ""}
        ${p.category || ""}
        ${p.brand || ""}
        ${p.subcategory || ""}
      `.toLowerCase();

      const matchesSearch = searchableText.includes(
        query.toLowerCase()
      );

      return (
        matchesCategory &&
        matchesSubcategory &&
        matchesSearch
      );
    });
  }, [active, activeSubcategory, query]);

  // Change main category.
  const handleCategoryChange = (categoryName) => {
    setActive(categoryName);
    setActiveSubcategory("All");
  };

  // Clear all filters.
  const clearFilters = () => {
    setQuery("");
    setActive("All");
    setActiveSubcategory("All");
  };

  return (
    <main className="page-shell">

      <SEO
        title="Shop Smartphones, Accessories & Gadgets"
        path="/shop"
        description="Browse smartphones, phone accessories, audio devices, wearables and quality gadgets at AB_Gadgets in Port Harcourt, Nigeria."
      />

      {/* PAGE HERO */}
      <section className="page-hero shop-hero">
        <span className="section-kicker">
          /// THE AB_GADGETS COLLECTION
        </span>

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

      {/* SHOP CONTENT */}
      <section className="page-content">

        {/* TOOLBAR */}
        <div className="shop-toolbar">

          {/* MAIN CATEGORIES */}
          <div className="category-filters">
            {categories.map((c) => (
              <button
                key={c}
                className={
                  active === c
                    ? "filter-chip active"
                    : "filter-chip"
                }
                onClick={() => handleCategoryChange(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {/* SEARCH */}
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

        {/* SUBCATEGORY FILTERS */}
        {active !== "All" && subcategories.length > 1 && (
          <div className="subcategory-section">

            <div className="subcategory-heading">
              <span>
                {active} <ChevronRight size={14} /> Explore by brand or type
              </span>
            </div>

            <div className="subcategory-filters">
              {subcategories.map((sub) => (
                <button
                  key={sub}
                  className={
                    activeSubcategory === sub
                      ? "filter-chip active"
                      : "filter-chip"
                  }
                  onClick={() => setActiveSubcategory(sub)}
                >
                  {sub === "All" ? `All ${active}` : sub}
                </button>
              ))}
            </div>

          </div>
        )}

        {/* RESULTS */}
        <div className="shop-results">
          <span>
            {visible.length}{" "}
            {visible.length === 1 ? "product" : "products"}
          </span>

          <span>
            {active === "All"
              ? "Curated for quality"
              : activeSubcategory === "All"
                ? active
                : activeSubcategory}
          </span>
        </div>

        {/* PRODUCT GRID */}
        {visible.length > 0 ? (
          <div className="products-grid shop-products">
            {visible.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No products found</h2>

            <p>
              Try another search or select a different category.
            </p>

            <button
              className="button"
              onClick={clearFilters}
            >
              Clear filters
            </button>
          </div>
        )}

      </section>
    </main>
  );
}