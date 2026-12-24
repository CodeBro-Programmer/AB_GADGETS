import { useEffect, useState } from "react";
import {
  ShoppingBag,
  ArrowUpRight,
  Check,
  CheckCircle2
} from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { add, count } = useCart();

  const [added, setAdded] = useState(false);
  const [notification, setNotification] = useState(false);
  const [cartCount, setCartCount] = useState(count);

  useEffect(() => {
    if (!added) return;

    const timer = setTimeout(() => {
      setAdded(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [added]);

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [notification]);

  const handleAddToCart = () => {
    add(product);

    setCartCount((previous) => previous + 1);
    setAdded(true);
    setNotification(true);
  };

  return (
    <article className="product-card">

      <Link
        className="product-image"
        to={`/product/${product.id}`}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
        />

        <span>{product.tag}</span>
      </Link>

      <div className="product-meta">

        <small>{product.category}</small>

        <Link to={`/product/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>

        <div className="product-bottom">

          <strong>{product.price}</strong>

          <div className="product-actions">

            <button
              type="button"
              onClick={handleAddToCart}
              className={added ? "added-to-cart" : ""}
              aria-label={`Add ${product.name} to cart`}
              title={added ? "Added to cart " : "Add to cart "}
            >
              {added ? (
                <Check size={18} strokeWidth={3} />
              ) : (
                <ShoppingBag size={17} />
              )}
            </button>

            <Link
              to={`/product/${product.id}`}
              aria-label={`View ${product.name}`}
            >
              <ArrowUpRight size={18} />
            </Link>

          </div>

        </div>

        {notification && (
          <div className="cart-add-status" role="status">
            <CheckCircle2 size={17} />

            <div>
              <strong>Added to cart!</strong>
              <span>
                {cartCount} {cartCount === 1 ? " product" : " products"} in your cart
              </span>
            </div>
          </div>
        )}

      </div>

    </article>
  );
}