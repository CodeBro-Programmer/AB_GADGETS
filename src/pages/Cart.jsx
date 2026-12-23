import { useState } from "react";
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

  // Convert displayed prices into numbers for calculating the subtotal.
  const getPrice = (price) => {
    if (typeof price === "number") return price;

    const parsed = Number(
      String(price).replace(/[^\d.]/g, "")
    );

    return Number.isFinite(parsed) ? parsed : 0;
  };

  const subtotal = items.reduce(
    (total, item) => total + getPrice(item.price) * item.quantity,
    0
  );

  const formatPrice = (amount) =>
    `₦${amount.toLocaleString("en-NG")}`;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCustomer((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleOrder = (e) => {
    e.preventDefault();

    if (!items.length) {
      setError("Your cart is empty.");
      return;
    }

    if (!customer.name.trim() || !customer.phone.trim() || !customer.location.trim()) {
      setError("Please complete all required customer details.");
      return;
    }

    let whatsappNumber = String(site.whatsapp || "").replace(/\D/g, "");

    // Convert Nigerian local numbers to international format.
    if (whatsappNumber.startsWith("0")) {
      whatsappNumber = `234${whatsappNumber.slice(1)}`;
    }

    if (!whatsappNumber) {
      setError("The store WhatsApp number has not been configured yet.");
      return;
    }

    const productList = items
      .map(
        (item, index) =>
          `${index + 1}. ${item.name}\n` +
          `   Quantity: ${item.quantity}\n` +
          `   Unit Price: ${item.price}\n` +
          `   Total: ${formatPrice(getPrice(item.price) * item.quantity)}`
      )
      .join("\n\n");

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
Subtotal: ${formatPrice(subtotal)}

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
        <span className="section-kicker">/// YOUR SELECTION</span>

        <h1>
          Your <em>cart.</em>
        </h1>

        <p>
          {count} item{count === 1 ? "" : "s"} selected.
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
            {/* CART PRODUCTS */}
            <div className="cart-list">
              {items.map((item) => (
                <article className="cart-row" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">
                    <small>{item.category}</small>

                    <h3>{item.name}</h3>

                    <strong>{item.price}</strong>
                  </div>

                  <div className="quantity-control">
                    <button
                      type="button"
                      onClick={() =>
                        update(item.id, item.quantity - 1)
                      }
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() =>
                        update(item.id, item.quantity + 1)
                      }
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <button
                    type="button"
                    className="remove-item"
                    onClick={() => remove(item.id)}
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 size={17} />
                  </button>
                </article>
              ))}
            </div>

            {/* ORDER SUMMARY */}
            <aside className="cart-summary">
              <span className="section-kicker">ORDER SUMMARY</span>

              <h2>Ready when you are.</h2>

              <div className="cart-summary-details">
                <div>
                  <span>Total Items</span>
                  <strong>{count}</strong>
                </div>

                <div>
                  <span>Subtotal</span>
                  <strong>{formatPrice(subtotal)}</strong>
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