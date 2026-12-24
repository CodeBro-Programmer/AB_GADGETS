import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  CheckCircle2,
  ShoppingBag,
  ArrowLeft,
  Cpu,
  Info,
  Check,
} from "lucide-react";

import products from "../data/products";
import { useCart } from "../context/CartContext";
import SEO from "../components/SEO";

export default function ProductDetails() {
  const { id } = useParams();

  const product = products.find((p) => p && String(p.id) === id);

  const { add, count } = useCart();

  const [added, setAdded] = useState(false);
  const [showStatus, setShowStatus] = useState(false);
  const [cartCount, setCartCount] = useState(count);

  useEffect(() => {
    if (!added) return;

    const timer = setTimeout(() => {
      setAdded(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [added]);

  useEffect(() => {
    if (!showStatus) return;

    const timer = setTimeout(() => {
      setShowStatus(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [showStatus]);

  const handleAddToCart = () => {
    add(product);

    setCartCount((previous) => previous + 1);
    setAdded(true);
    setShowStatus(true);
  };

  if (!product) {
    return (
      <main className="page-shell">
        <div className="empty-state">
          <h1>Product not found.</h1>

          <Link className="button" to="/shop">
            Back to shop
          </Link>
        </div>
      </main>
    );
  }

  const specifications = product.specifications
    ? Object.entries(product.specifications).filter(
        ([, value]) =>
          value !== null &&
          value !== undefined &&
          String(value).trim() !== ""
      )
    : [];

  const specificationTitle = {
    Smartphones: "Technical specifications",
    Laptops: "Hardware specifications",
    Smartwatches: "Device specifications",
    "Smart Glasses": "Technical specifications",
    Drones: "Technical specifications",
  };

  return (
    <main className="page-shell">

      <SEO
        title={`${product.name} in Port Harcourt`}
        path={`/product/${product.id}`}
        description={`Explore ${product.name} at AB_Gadgets in Port Harcourt. Contact the store to confirm current price, stock and product specifications.`}
        image={product.image}
        type="product"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          image: [product.image],
          category: product.category,
          brand: {
            "@type": "Brand",
            name: product.brand || "AB_Gadgets",
          },
          description: `Explore ${product.name} at AB_Gadgets.`,
        }}
      />

      {/* PRODUCT OVERVIEW */}
      <section className="page-content product-detail">

        <div className="detail-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="detail-copy">

          <Link to="/shop" className="back-link">
            <ArrowLeft size={15} />
            Back to shop
          </Link>

          <span className="section-kicker">
            {product.brand
              ? `${product.brand} / ${product.category}`
              : product.category}
          </span>

          <h1>{product.name}</h1>

          <div className="detail-price">
            {product.price}
          </div>

          <p className="detail-description">
            Discover a quality tech essential selected for everyday
            performance, convenience and style. Contact AB_Gadgets
            for current availability, colour options and product details.
          </p>

          <ul>
            <li>
              <CheckCircle2 />
              Quality-focused selection
            </li>

            <li>
              <CheckCircle2 />
              Product availability confirmed before purchase
            </li>

            <li>
              <CheckCircle2 />
              Helpful customer support
            </li>
          </ul>

          {/* ADD TO CART BUTTON */}
          <button
            type="button"
            className={`button product-add-button ${added ? "product-added" : ""}`}
            onClick={handleAddToCart}
          >
            {added ? (
              <>
                <Check size={18} strokeWidth={3} />
                Added to Cart
              </>
            ) : (
              <>
                <ShoppingBag size={17} />
                Add to Cart
              </>
            )}
          </button>

          {/* CART CONFIRMATION */}
          {showStatus && (
            <div className="product-cart-status" role="status">
              <CheckCircle2 size={19} />

              <div>
                <strong>Successfully added to cart!</strong>

                <span>
                  {cartCount}{" "}
                  {cartCount === 1 ? "product" : "products"} in your cart.
                </span>
              </div>

              <Link to="/cart">
                View Cart
                <ArrowLeft size={14} />
              </Link>
            </div>
          )}

        </div>
      </section>

      {/* PRODUCT SPECIFICATIONS */}
      {specifications.length > 0 && (
        <section className="page-content product-specifications">

          <div className="specifications-heading">

            <div>
              <span className="section-kicker">
                /// KNOW YOUR DEVICE
              </span>

              <h2>
                {specificationTitle[product.category] ||
                  "Product specifications"}
              </h2>

              <p>
                Explore the technical details and features of the{" "}
                {product.name}.
              </p>
            </div>

            <div className="specifications-icon">
              <Cpu size={25} />
            </div>

          </div>

          <div className="specifications-grid">

            {specifications.map(([key, value]) => (
              <div className="specification-item" key={key}>
                <span>
                  {key.replace(/([A-Z])/g, " $1").trim()}
                </span>

                <strong>{value}</strong>
              </div>
            ))}

          </div>

          <div className="specifications-note">
            <Info size={16} />

            <p>
              Specifications may vary depending on the product
              variant and region. Contact AB_Gadgets to confirm
              the exact configuration available.
            </p>
          </div>

        </section>
      )}

    </main>
  );
}