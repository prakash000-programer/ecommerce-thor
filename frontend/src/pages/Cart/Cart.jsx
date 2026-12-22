import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";

function getInitials(name) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export default function Cart() {
  const { items, subtotal, shipping, total, updateQuantity, removeFromCart, clearCart } = useCart();

  return (
    <section>
      <div className="section-header">
        <div>
          <h2>Shopping Cart</h2>
          <p className="section-subtitle">
            {items.length === 0
              ? "Your cart is currently empty."
              : "Review your items and adjust quantities before checkout."}
          </p>
        </div>
        {items.length > 0 && (
          <button type="button" className="btn-ghost btn-sm" onClick={clearCart}>
            Clear cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <h2>Your cart is empty</h2>
          <p>Looks like you haven&apos;t added anything yet. Explore our latest collection.</p>
          <Link className="button-link btn-lg" to="/">Browse products</Link>
        </div>
      ) : (
        <div className="two-col-layout">
          <div className="card">
            <ul className="cart-list">
              {items.map((item) => (
                <li key={item.id} className="cart-item">
                  <div
                    className="cart-thumb"
                    style={{ background: item.accent || "linear-gradient(135deg, #1e293b, #3b82f6)" }}
                    aria-hidden="true"
                  >
                    {getInitials(item.name)}
                  </div>
                  <div>
                    <Link className="cart-item-title" to={`/product/${item.id}`}>
                      {item.name}
                    </Link>
                    <span className="cart-item-sub">
                      ${Number(item.price).toFixed(2)} each · {item.category || "Featured"}
                    </span>
                  </div>
                  <div className="qty-control" aria-label={`Quantity for ${item.name}`}>
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <strong>${(Number(item.price) * item.quantity).toFixed(2)}</strong>
                  <button
                    type="button"
                    className="btn-danger btn-sm"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <aside className="card">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
            </div>
            {shipping > 0 && (
              <p className="section-subtitle" style={{ fontSize: "0.82rem", margin: "0.25rem 0 0" }}>
                Add ${(150 - subtotal).toFixed(2)} more for free shipping.
              </p>
            )}
            <div className="summary-row total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div style={{ display: "grid", gap: "0.6rem", marginTop: "1rem" }}>
              <Link className="button-link btn-lg btn-block" to="/payment">
                Proceed to checkout
              </Link>
              <Link className="button-link btn-secondary btn-block" to="/">
                Continue shopping
              </Link>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
