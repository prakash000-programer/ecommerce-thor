import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";

export default function Payment() {
  const { items, subtotal, shipping, total, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(null);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    country: "United States",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderPlaced({
      orderId,
      email: form.email,
      total,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    });
    clearCart();
  }

  if (orderPlaced) {
    return (
      <div className="empty-state">
        <div className="status-pill status-paid" style={{ marginBottom: "1rem" }}>
          Order Confirmed (Demo)
        </div>
        <h2>Thank you for your order!</h2>
        <p>
          Order <strong>{orderPlaced.orderId}</strong> ({orderPlaced.itemCount} items, $
          {orderPlaced.total.toFixed(2)}) has been recorded in this UI preview. A receipt would be
          sent to <strong>{orderPlaced.email}</strong> once backend checkout is connected.
        </p>
        <Link className="button-link btn-lg" to="/">Back to store</Link>
      </div>
    );
  }

  return (
    <section>
      <div className="section-header">
        <div>
          <h2>Checkout</h2>
          <p className="section-subtitle">
            Complete your shipping and payment details below.
          </p>
        </div>
      </div>

      <div className="notice notice-info">
        This checkout screen is a frontend preview. Connect a payment provider on the backend before accepting real payments.
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <h2>No items to check out</h2>
          <p>Add a product to your cart before proceeding to payment.</p>
          <Link className="button-link" to="/">Browse products</Link>
        </div>
      ) : (
        <form className="two-col-layout" onSubmit={handleSubmit}>
          <div style={{ display: "grid", gap: "1.25rem" }}>
            <div className="card">
              <h3>Shipping Information</h3>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="fullName">Full name</label>
                  <input
                    id="fullName"
                    name="fullName"
                    className="input"
                    required
                    placeholder="Alex Morgan"
                    value={form.fullName}
                    onChange={handleChange}
                  />
                </div>
                <div className="field">
                  <label htmlFor="email">Email address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="input"
                    required
                    placeholder="alex@example.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="field field-full">
                  <label htmlFor="address">Street address</label>
                  <input
                    id="address"
                    name="address"
                    className="input"
                    required
                    placeholder="123 Market Street, Apt 4B"
                    value={form.address}
                    onChange={handleChange}
                  />
                </div>
                <div className="field">
                  <label htmlFor="city">City</label>
                  <input
                    id="city"
                    name="city"
                    className="input"
                    required
                    placeholder="San Francisco"
                    value={form.city}
                    onChange={handleChange}
                  />
                </div>
                <div className="field">
                  <label htmlFor="postalCode">Postal code</label>
                  <input
                    id="postalCode"
                    name="postalCode"
                    className="input"
                    required
                    placeholder="94105"
                    value={form.postalCode}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div className="card">
              <h3>Payment Method</h3>
              <div className="form-grid">
                <div className="field field-full">
                  <label htmlFor="cardNumber">Card number (demo only)</label>
                  <input
                    id="cardNumber"
                    name="cardNumber"
                    className="input"
                    required
                    placeholder="4242 •••• •••• 4242"
                    value={form.cardNumber}
                    onChange={handleChange}
                  />
                </div>
                <div className="field">
                  <label htmlFor="expiry">Expiration</label>
                  <input
                    id="expiry"
                    name="expiry"
                    className="input"
                    required
                    placeholder="MM / YY"
                    value={form.expiry}
                    onChange={handleChange}
                  />
                </div>
                <div className="field">
                  <label htmlFor="cvc">Security code</label>
                  <input
                    id="cvc"
                    name="cvc"
                    className="input"
                    required
                    placeholder="123"
                    value={form.cvc}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>

          <aside className="card">
            <h3>Order Summary</h3>
            <ul className="cart-list" style={{ marginBottom: "1rem" }}>
              {items.map((item) => (
                <li key={item.id} className="summary-row" style={{ padding: "0.45rem 0", borderBottom: "1px solid var(--border)" }}>
                  <span>{item.name} × {item.quantity}</span>
                  <strong>${(Number(item.price) * item.quantity).toFixed(2)}</strong>
                </li>
              ))}
            </ul>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="summary-row total">
              <span>Total due</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button type="submit" className="btn-lg btn-block" style={{ marginTop: "1rem" }}>
              Place demo order (${total.toFixed(2)})
            </button>
          </aside>
        </form>
      )}
    </section>
  );
}
