import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  User,
  Phone,
  MapPin,
  MessageSquare,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  X
} from "lucide-react";

import { useCart } from "../context/CartContext";
import site from "../data/site";
import SEO from "../components/SEO";

export default function Cart() {
  const { items, update, remove, count } = useCart();

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    location: "",
    instructions: "",
  });

  const [error, setError] = useState("");
  const [cartNotice, setCartNotice] = useState("");
  const [noticeType, setNoticeType] = useState("success");

  // Display a cart notification.
  const showCartNotice = (message, type = "success") => {
    setCartNotice(message);
    setNoticeType(type);
  };

  useEffect(() => {
    if (!cartNotice) return;

    const timer = setTimeout(() => {
      setCartNotice("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [cartNotice]);

  // Update product quantity.
  const handleQuantityChange = (item, newQuantity) => {
    if (newQuantity < 1) return;

    update(item.id, newQuantity);

    showCartNotice(
      `${item.name} quantity updated to ${newQuantity}.`
    );
  };

  // Remove product from cart.
  const handleRemove = (item) => {
    remove(item.id);

    showCartNotice(
      `${item.name} has been removed from your cart.`,
      "error"
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCustomer((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  // Format Nigerian currency.
  const formatPrice = (amount) =>
    `₦${amount.toLocaleString("en-NG")}`;

  // Identify whether every product has a fixed numeric price.
  const getPrice = (price) => {
    if (typeof price === "number") {
      return Number.isFinite(price) ? price : null;
    }

    const value = String(price || "").trim();

    // Do not treat "From ₦..." or "Price on request" as fixed prices.
    if (
      /^from\b/i.test(value) ||
      /price on request/i.test(value)
    ) {
      return null;
    }

    const parsed = Number(value.replace(/[^\d.]/g, ""));

    return Number.isFinite(parsed) && parsed > 0
      ? parsed
      : null;
  };

  const hasUnconfirmedPrices = items.some(
    (item) => getPrice(item.price) === null
  );

  const subtotal = items.reduce((total, item) => {
    const price = getPrice(item.price);

    return price === null
      ? total
      : total + price * item.quantity;
  }, 0);

  const handleOrder = (e) => {
    e.preventDefault();

    if (!items.length) {
      setError("Your cart is empty.");
      return;
    }

    if (
      !customer.name.trim() ||
      !customer.phone.trim() ||
      !customer.location.trim()
    ) {
      setError("Please complete all required customer details.");
      return;
    }

    let whatsappNumber = String(site.whatsapp || "").replace(/\D/g, "");

    if (whatsappNumber.startsWith("0")) {
      whatsappNumber = `234${whatsappNumber.slice(1)}`;
    }

    if (!whatsappNumber) {
      setError("The store WhatsApp number has not been configured yet.");
      return;
    }

    const productList = items
      .map((item, index) => {
        const price = getPrice(item.price);

        const lineTotal =
          price === null
            ? "To be confirmed"
            : formatPrice(price * item.quantity);

        return (
          `${index + 1}. ${item.name}\n` +
          `   Quantity: ${item.quantity}\n` +
          `   Unit Price: ${item.price}\n` +
          `   Total: ${lineTotal}`
        );
      })
      .join("\n\n");

    const subtotalText = hasUnconfirmedPrices
      ? "Some product prices require confirmation."
      : formatPrice(subtotal);

    const message = `
Hello ${site.name}, I would like to place an order.

CUSTOMER DETAILS
Name: ${customer.name}
Phone: ${customer.phone}
Delivery Location: ${customer.location}

ORDER DETAILS
${productList}

ORDER SUMMARY
Total Items: ${count}
Subtotal: ${subtotalText}

ADDITIONAL INSTRUCTIONS
${customer.instructions.trim() || "None"}

Please confirm product availability, final pricing and delivery arrangements.

Thank you.
    `.trim();

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="page-shell">

      <SEO
        title="Your Shopping Cart"
        path="/cart"
        description="Review your selected AB_Gadgets products and place your order through WhatsApp."
        noindex
      />

      <section className="page-hero compact-hero">
        <span className="section-kicker">
          /// YOUR SELECTION
        </span>

        <h1>
          Your <em>cart.</em>
        </h1>

        <p>
          {count} {count === 1 ? "item" : "items"} selected.
        </p>
      </section>

      <section className="page-content cart-content">

        {!items.length ? (

          <div className="empty-state">
            <ShoppingBag size={36} />

            <h2>Your cart is waiting.</h2>

            <p>
              Explore the collection and add something you love.
            </p>

            <Link className="button" to="/shop">
              Explore the shop
            </Link>
          </div>

        ) : (

          <>

            {/* CART NOTIFICATION */}
            {cartNotice && (
              <div
                className={`cart-page-notice ${noticeType}`}
                role="status"
              >
                {noticeType === "success" ? (
                  <CheckCircle2 size={19} />
                ) : (
                  <Trash2 size={19} />
                )}

                <span>{cartNotice}</span>

                <button
                  type="button"
                  onClick={() => setCartNotice("")}
                  aria-label="Dismiss notification"
                >
                  <X size={17} />
                </button>
              </div>
            )}

            {/* CART PRODUCTS */}
            <div className="cart-list">

              {items.map((item) => (

                <article className="cart-row" key={item.id}>

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="cart-item-info">

                    <small>{item.category}</small>

                    <h3>{item.name}</h3>

                    <strong>{item.price}</strong>

                  </div>

                  {/* QUANTITY CONTROL */}
                  <div className="quantity-control">

                    <button
                      type="button"
                      onClick={() =>
                        handleQuantityChange(
                          item,
                          item.quantity - 1
                        )
                      }
                      disabled={item.quantity <= 1}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() =>
                        handleQuantityChange(
                          item,
                          item.quantity + 1
                        )
                      }
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>

                  </div>

                  {/* REMOVE PRODUCT */}
                  <button
                    type="button"
                    className="remove-item"
                    onClick={() => handleRemove(item)}
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 size={17} />
                  </button>

                </article>

              ))}

            </div>

            {/* ORDER SUMMARY */}
            <aside className="cart-summary">

              <span className="section-kicker">
                ORDER SUMMARY
              </span>

              <h2>Ready when you are.</h2>

              <div className="cart-summary-details">

                <div>
                  <span>Total Items</span>
                  <strong>{count}</strong>
                </div>

                <div>
                  <span>Subtotal</span>

                  <strong>
                    {hasUnconfirmedPrices
                      ? "To be confirmed"
                      : formatPrice(subtotal)}
                  </strong>
                </div>

              </div>

              <p>
                Final pricing, product availability and delivery
                arrangements will be confirmed by our team.
              </p>

              <Link className="continue-shopping" to="/shop">
                Continue shopping <ArrowRight size={15} />
              </Link>

            </aside>

            {/* CUSTOMER ORDER FORM */}
            <section className="cart-checkout">

              <div className="checkout-heading">

                <span className="section-kicker">
                  /// COMPLETE YOUR ORDER
                </span>

                <h2>
                  Where should we <em>reach you?</em>
                </h2>

                <p>
                  Provide your details below. Your selected products
                  will automatically be included in your WhatsApp order.
                </p>

              </div>

              <form
                className="checkout-form"
                onSubmit={handleOrder}
              >

                <div className="checkout-form-grid">

                  <div className="checkout-field">

                    <label htmlFor="customer-name">
                      Full Name *
                    </label>

                    <div className="checkout-input">
                      <User size={17} />

                      <input
                        id="customer-name"
                        type="text"
                        name="name"
                        placeholder="Enter your full name"
                        value={customer.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                  </div>

                  <div className="checkout-field">

                    <label htmlFor="customer-phone">
                      Phone Number *
                    </label>

                    <div className="checkout-input">
                      <Phone size={17} />

                      <input
                        id="customer-phone"
                        type="tel"
                        name="phone"
                        placeholder="Enter your phone number"
                        value={customer.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>

                  </div>

                  <div className="checkout-field full-width">

                    <label htmlFor="customer-location">
                      Delivery Location *
                    </label>

                    <div className="checkout-input">
                      <MapPin size={17} />

                      <input
                        id="customer-location"
                        type="text"
                        name="location"
                        placeholder="Enter your delivery address or location"
                        value={customer.location}
                        onChange={handleChange}
                        required
                      />
                    </div>

                  </div>

                  <div className="checkout-field full-width">

                    <label htmlFor="customer-instructions">
                      Additional Instructions
                    </label>

                    <div className="checkout-textarea">
                      <MessageSquare size={17} />

                      <textarea
                        id="customer-instructions"
                        name="instructions"
                        placeholder="Any additional information about your order..."
                        value={customer.instructions}
                        onChange={handleChange}
                        rows={4}
                      />

                    </div>

                  </div>

                </div>

                {error && (
                  <p className="checkout-error" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="whatsapp-checkout-button"
                >
                  <MessageCircle size={19} />
                  Order via WhatsApp
                  <ArrowRight size={17} />
                </button>

                <p className="checkout-note">
                  Your order will be sent directly to AB_Gadgets
                  through WhatsApp. No payment is collected on this page.
                </p>

              </form>

            </section>

          </>

        )}

      </section>

    </main>
  );
}